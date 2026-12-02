import { createParla, direction } from '@parlajs/core';
import type { Locale, Translations } from '@parlajs/core';
import { localeLabel } from '@showcase/kit/locale.ts';

import { startFrameworks } from './frameworks.ts';
import { catalog } from './parla/catalog.js';
import { checkout } from './parla/namespaces/checkout.js';
import { pluralsIcu } from './parla/namespaces/pluralsIcu.js';

type Messages = Translations<typeof checkout | typeof pluralsIcu>;

interface Example {
  readonly label: string;
  readonly namespace: string;
  readonly message: string;
  readonly param: string;
  readonly text: (t: Messages, value: number) => string;
  /** The plural forms each bubble lists; unset for a message without any. */
  readonly plural?: Intl.PluralRuleType;
}

const examples: ReadonlyArray<Example> = [
  {
    label: 'Cart',
    namespace: 'checkout',
    message: 'items',
    param: 'count',
    text: (t, count) => t.checkout.items({ count }),
    plural: 'cardinal',
  },
  {
    label: 'Place',
    namespace: 'pluralsIcu',
    message: 'place',
    param: 'place',
    text: (t, place) => t.pluralsIcu.place({ place }),
    plural: 'ordinal',
  },
  {
    label: 'Total',
    namespace: 'checkout',
    message: 'total',
    param: 'amount',
    text: (t, amount) => t.checkout.total({ amount }),
  },
];

const FORMS = ['zero', 'one', 'two', 'few', 'many', 'other'];

function element(id: string): HTMLElement {
  const found = document.querySelector<HTMLElement>(`#${id}`);
  if (!found) {
    throw new Error(`index.html has no #${id}`);
  }
  return found;
}

const create = (tag: string, className: string, textContent = ''): HTMLElement =>
  Object.assign(document.createElement(tag), { className, textContent });

/** Stacks hidden copies under `shown`, so its box fits the tallest of them whatever it shows. */
function stack(className: string, shown: HTMLElement, ghosts: Iterable<HTMLElement>): HTMLElement {
  const box = create('div', `stack ${className}`);
  box.append(shown);
  for (const ghost of ghosts) {
    ghost.classList.add('ghost');
    box.append(ghost);
  }
  return box;
}

interface Bubble {
  readonly locale: Locale;
  readonly t: Messages;
  readonly text: HTMLElement;
  readonly name: HTMLElement;
  readonly forms: HTMLElement;
}

// Before the `await` below, which `pageshow` does not wait for.
startFrameworks();

const input = element('value') as HTMLInputElement;
const code = element('code');
let [example] = examples;

function codeOf({ namespace, message, param }: Example, value: number): Array<Node | string> {
  return [
    create('span', 'keyword', 'const'),
    ' t = ',
    create('span', 'keyword', 'await'),
    ' parla.',
    create('span', 'call', 'load'),
    `([${namespace}]);\nt.${namespace}.`,
    create('span', 'call', message),
    `({ ${param}: `,
    create('span', 'number', String(value)),
    ' })',
  ];
}

code.after(
  ...examples.map((one) => {
    const ghost = create('code', 'ghost');
    ghost.append(...codeOf(one, Number(input.max)));
    return ghost;
  }),
);
code.replaceChildren(...codeOf(example, input.valueAsNumber));

const parla = createParla({ catalog });
const bubbles = await Promise.all(
  parla.locales.map(async (locale): Promise<Bubble> => {
    const t = await parla.load([checkout, pluralsIcu], locale);
    return {
      locale,
      t,
      text: create('p', 'text'),
      name: create('span', 'name'),
      forms: create('span', 'forms'),
    };
  }),
);

const fallbackOf = (locale: Locale): string => catalog.fallbacks?.[locale]?.[0] ?? '';

const nameOf = (locale: Locale, borrowed: boolean): string =>
  localeLabel(locale) + (borrowed ? `, from ${localeLabel(fallbackOf(locale))}` : '');

function rulesOf(locale: Locale, type: Intl.PluralRuleType): Intl.PluralRules {
  // As Parla does: the fallback's rules where `Intl` lacks the locale's.
  return new Intl.PluralRules([locale, ...(catalog.fallbacks?.[locale] ?? [])], { type });
}

const namesOf = (rules: Intl.PluralRules): ReadonlyArray<string> => {
  const known = rules.resolvedOptions().pluralCategories;
  return FORMS.filter((form) => known.some((one) => one === form));
};

/** A bubble's messages at their longest: values of one shape differ only in digits. */
function longest({ t }: Bubble): Iterable<HTMLElement> {
  const texts = new Map<string, string>();
  for (const { text } of examples) {
    for (let value = 0; value <= Number(input.max); value += 1) {
      const shown = text(t, value);
      const shape = shown.replaceAll(/\p{Nd}+/gu, '#');
      if (shown.length > (texts.get(shape)?.length ?? -1)) {
        texts.set(shape, shown);
      }
    }
  }
  return [...texts.values()].map((shown) => create('p', 'text', shown));
}

/** A bubble's foot at its widest: the borrowed name and every form, each highlighted. */
function widest({ locale }: Bubble): Iterable<HTMLElement> {
  return (['cardinal', 'ordinal'] as const).map((type) => {
    const forms = create('span', 'forms');
    forms.append(...namesOf(rulesOf(locale, type)).map((name) => create('b', '', name)));
    const foot = create('div', 'foot');
    foot.append(create('span', 'name', nameOf(locale, fallbackOf(locale) !== '')), forms);
    return foot;
  });
}

element('bubbles').replaceChildren(
  ...bubbles.map((bubble) => {
    const { locale, text, name, forms } = bubble;
    const item = document.createElement('li');
    item.lang = locale;
    item.dir = direction(locale);
    const foot = create('div', 'foot');
    foot.append(name, forms);
    item.append(stack('texts', text, longest(bubble)), stack('feet', foot, widest(bubble)));
    return item;
  }),
);

const calm = matchMedia('(prefers-reduced-motion: reduce)');

function showText(target: HTMLElement, text: string): void {
  const { textContent: shown } = target;
  if (shown === text) {
    return;
  }
  target.textContent = text;
  // A drag would restart the fade at every step, and the text would stay dim.
  if (shown && !calm.matches && target.getAnimations().length === 0) {
    target.animate({ opacity: [0.35, 1], translate: ['0 0.2rem', '0 0'] }, 200);
  }
}

function showForms({ locale, forms }: Bubble, value: number): void {
  const type = example.plural;
  let names: ReadonlyArray<string> = [];
  let current = '';
  if (type) {
    const rules = rulesOf(locale, type);
    names = namesOf(rules);
    current = rules.select(value);
  }
  if (forms.textContent === names.join('') && forms.dataset.current === current) {
    return;
  }
  forms.dataset.current = current;
  forms.replaceChildren(
    ...names.map((name) => {
      const form = document.createElement(name === current ? 'b' : 'span');
      form.textContent = name;
      return form;
    }),
  );
}

function render(): void {
  const { text } = example;
  const value = input.valueAsNumber;
  code.replaceChildren(...codeOf(example, value));
  const texts = new Map<string, string>(bubbles.map(({ locale, t }) => [locale, text(t, value)]));
  for (const bubble of bubbles) {
    const { locale } = bubble;
    showText(bubble.text, texts.get(locale) ?? '');
    bubble.name.textContent = nameOf(locale, texts.get(fallbackOf(locale)) === texts.get(locale));
    showForms(bubble, value);
  }
}

const buttons = examples.map((one) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = one.label;
  button.addEventListener('click', () => {
    example = one;
    for (const other of buttons) {
      other.ariaPressed = String(other === button);
    }
    render();
  });
  button.ariaPressed = String(one === example);
  return button;
});
element('messages').append(...buttons);

// A drag renders where it stops, not at every step it passes.
let settle: ReturnType<typeof setTimeout> | undefined;
input.addEventListener('input', () => {
  clearTimeout(settle);
  settle = setTimeout(render, 120);
});
element('less').addEventListener('click', () => {
  input.stepDown();
  render();
});
element('more').addEventListener('click', () => {
  input.stepUp();
  render();
});
render();

// A short count on arrival shows that the bubbles answer to the value; it ends by itself.
if (!calm.matches) {
  const steps = [0, 1, 2, 3];
  const play = setInterval(() => {
    const next = steps.shift();
    if (next === undefined) {
      clearInterval(play);
    } else {
      input.valueAsNumber = next;
      render();
    }
  }, 900);
  const stop = (): void => {
    clearInterval(play);
  };
  addEventListener('pointerdown', stop, { once: true });
  addEventListener('keydown', stop, { once: true });
}
