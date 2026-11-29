import { useParla } from '@parlajs/solid';
import type { Translations } from '@parlajs/solid';
import { createSignal } from 'solid-js';
import type { Element } from 'solid-js';

import { account } from '../../parla/namespaces/account.js';
import { checkout } from '../../parla/namespaces/checkout.js';

const PRICE = 19.9;
const delivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
const termsLink = (children: Element): Element => <a href="#/typed-props">{children}</a>;

function Cart(props: { readonly t: Translations<typeof checkout> }): Element {
  const [count, setCount] = createSignal(2);
  return (
    <section class="card">
      <h2>{props.t.checkout.title()}</h2>
      <p class="output">{props.t.checkout.items({ count: count() })}</p>
      <div class="row">
        <button
          type="button"
          aria-label={props.t.checkout.remove()}
          onClick={() => {
            setCount((current) => Math.max(0, current - 1));
          }}>
          −
        </button>
        <button
          type="button"
          aria-label={props.t.checkout.add()}
          onClick={() => {
            setCount((current) => current + 1);
          }}>
          +
        </button>
      </div>
      <p>{props.t.checkout.total({ amount: count() * PRICE })}</p>
      <p>{props.t.checkout.delivery({ date: delivery })}</p>
      <p class="muted">{props.t.checkout.terms({ link: termsLink })}</p>
      <button type="button" class="primary" disabled={count() === 0}>
        {props.t.checkout.pay()}
      </button>
    </section>
  );
}

function Profile(props: { readonly t: Translations<typeof account> }): Element {
  const [place, setPlace] = createSignal(3);
  return (
    <section class="card">
      <h2>{props.t.account.title()}</h2>
      <p>{props.t.account.greeting({ name: 'Ada' })}</p>
      <p>
        <button
          type="button"
          class="link"
          onClick={() => {
            setPlace((current) => (current % 12) + 1);
          }}>
          {props.t.account.rank({ place: place() })}
        </button>
      </p>
      <p class="muted">{props.t.account.role({ role: 'member' })}</p>
    </section>
  );
}

export function TypedPropsDemo(): Element {
  // `t` holds both namespaces; each child asks for only one.
  const { t } = useParla([checkout, account]);
  return (
    <div class="grid">
      <Cart t={t()} />
      <Profile t={t()} />
    </div>
  );
}
