import { createParla, direction } from '@parlajs/core';
import type { Locale, Translations } from '@parlajs/core';
import { localeName } from '@playground/kit/locale.ts';

import { startFrameworks } from './frameworks.ts';
import { catalog } from './parla/catalog.js';
import { checkout } from './parla/namespaces/checkout.js';
import { pluralsIcu } from './parla/namespaces/pluralsIcu.js';

type Messages = Translations<typeof checkout | typeof pluralsIcu>;

interface Example {
  readonly label: string;
  readonly call: string;
  readonly param: string;
  readonly text: (t: Messages, value: number) => string;
  /** The plural forms each bubble lists; unset for a message without any. */
  readonly plural?: Intl.PluralRuleType;
}

const examples: ReadonlyArray<Example> = [
  {
    label: 'Cart',
    call: 't.checkout.items',
    param: 'count',
    text: (t, count) => t.checkout.items({ count }),
    plural: 'cardinal',
  },
  {
    label: 'Place',
    call: 't.pluralsIcu.place',
    param: 'place',
    text: (t, place) => t.pluralsIcu.place({ place }),
    plural: 'ordinal',
  },
  {
    label: 'Total',
    call: 't.checkout.total',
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

const create = (tag: string, className: string): HTMLElement =>
  Object.assign(document.createElement(tag), { className });

interface Bubble {
  readonly locale: Locale;
  readonly t: Messages;
  readonly text: HTMLElement;
  readonly name: HTMLElement;
  readonly forms: HTMLElement;
}

// Before the `await` below, which `pageshow` does not wait for.
startFrameworks();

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

element('bubbles').replaceChildren(
  ...bubbles.map(({ locale, text, name, forms }) => {
    const item = document.createElement('li');
    item.lang = locale;
    item.dir = direction(locale);
    const foot = create('div', 'foot');
    foot.append(name, forms);
    item.append(text, foot);
    return item;
  }),
);

const input = element('value') as HTMLInputElement;
const code = element('code');
let [example] = examples;

function showForms({ locale, forms }: Bubble, value: number): void {
  const type = example.plural;
  let names: ReadonlyArray<string> = [];
  let current = '';
  if (type) {
    // As Parla does: the fallback's rules where `Intl` lacks the locale's.
    const rules = new Intl.PluralRules([locale, ...(catalog.fallbacks?.[locale] ?? [])], { type });
    const known = rules.resolvedOptions().pluralCategories;
    names = FORMS.filter((form) => known.some((one) => one === form));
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
  const { call, param, text } = example;
  const value = input.valueAsNumber;
  const shown = document.createElement('b');
  shown.textContent = String(value);
  code.replaceChildren(`${call}({ ${param}: `, shown, ' })');
  const texts = new Map<string, string>(bubbles.map(({ locale, t }) => [locale, text(t, value)]));
  for (const bubble of bubbles) {
    const { locale } = bubble;
    bubble.text.textContent = texts.get(locale) ?? '';
    const [fallback = ''] = catalog.fallbacks?.[locale] ?? [];
    const borrowed = texts.get(fallback) === texts.get(locale);
    bubble.name.textContent =
      localeName(locale) + (borrowed ? `, from ${localeName(fallback)}` : '');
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

input.addEventListener('input', render);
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
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
