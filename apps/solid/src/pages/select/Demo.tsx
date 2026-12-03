import { useParla } from '@parlajs/solid';
import type { Translations } from '@parlajs/solid';
import { createMemo, createSignal, For } from 'solid-js';
import type { Element } from 'solid-js';

import { select } from '../../parla/namespaces/select.js';

const METHODS = ['card', 'transfer', 'cash', 'voucher'] as const;
const ROLES = ['admin', 'member', 'other'] as const;

type Method = (typeof METHODS)[number];

/** Each key takes only its own params; any other string needs them all. */
function payment(t: Translations<typeof select>, method: Method): [call: string, text: string] {
  if (method === 'card') {
    return ["{ method: 'card', last4: '4242' }", t.select.payment({ method, last4: '4242' })];
  }
  if (method === 'transfer') {
    return [
      "{ method: 'transfer', reference: 'INV-2048' }",
      t.select.payment({ method, reference: 'INV-2048' }),
    ];
  }
  if (method === 'cash') {
    return ["{ method: 'cash' }", t.select.payment({ method })];
  }
  // An unlisted literal is a type error; as a `string`, `voucher` reaches `*`.
  return [
    "{ method: 'voucher' as string, last4: '', reference: '' }",
    t.select.payment({ method: method as string, last4: '', reference: '' }),
  ];
}

function Choice<Option extends string>(props: {
  readonly name: string;
  readonly options: ReadonlyArray<Option>;
  readonly value: Option;
  readonly onChange: (value: Option) => void;
}): Element {
  return (
    <div class="choice" role="radiogroup" aria-label={props.name} dir="ltr">
      <code>{props.name}</code>
      <For each={props.options}>
        {(option) => (
          <button
            type="button"
            role="radio"
            aria-checked={option === props.value ? 'true' : 'false'}
            onClick={() => {
              props.onChange(option);
            }}>
            {option}
          </button>
        )}
      </For>
    </div>
  );
}

export function SelectDemo(): Element {
  const { t } = useParla([select]);
  const [method, setMethod] = createSignal<Method>('card');
  const [role, setRole] = createSignal<(typeof ROLES)[number]>('member');
  const paid = createMemo(() => payment(t(), method()));

  return (
    <>
      <Choice
        name="method"
        options={METHODS}
        value={method()}
        onChange={(next) => {
          setMethod(next);
        }}
      />
      <pre class="call" dir="ltr">
        t().select.payment({paid()[0]})
      </pre>
      <p class="output">{paid()[1]}</p>
      <Choice
        name="role"
        options={ROLES}
        value={role()}
        onChange={(next) => {
          setRole(next);
        }}
      />
      <p class="output">{t().select.role({ role: role() })}</p>
    </>
  );
}
