import { useParla } from '@parlajs/solid';
import { createSignal } from 'solid-js';
import type { Element } from 'solid-js';

import { account } from '../../parla/namespaces/account.js';
import { checkout } from '../../parla/namespaces/checkout.js';

const PRICE = 19.9;
const delivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
const termsLink = (children: Element): Element => <a href="#/components">{children}</a>;

function Cart(): Element {
  const { t } = useParla([checkout]);
  const [count, setCount] = createSignal(2);
  return (
    <section class="card">
      <h2>{t().checkout.title()}</h2>
      <p class="output">{t().checkout.items({ count: count() })}</p>
      <div class="row">
        <button
          type="button"
          aria-label={t().checkout.remove()}
          onClick={() => {
            setCount((current) => Math.max(0, current - 1));
          }}>
          −
        </button>
        <button
          type="button"
          aria-label={t().checkout.add()}
          onClick={() => {
            setCount((current) => current + 1);
          }}>
          +
        </button>
      </div>
      <p>{t().checkout.total({ amount: count() * PRICE })}</p>
      <p>{t().checkout.delivery({ date: delivery })}</p>
      <p class="muted">{t().checkout.terms({ link: termsLink })}</p>
      <button type="button" class="primary" disabled={count() === 0}>
        {t().checkout.pay()}
      </button>
    </section>
  );
}

function Profile(): Element {
  const { t } = useParla([account]);
  const [place, setPlace] = createSignal(3);
  return (
    <section class="card">
      <h2>{t().account.title()}</h2>
      <p>{t().account.greeting({ name: 'Ada' })}</p>
      <p>
        <button
          type="button"
          class="link"
          onClick={() => {
            setPlace((current) => (current % 12) + 1);
          }}>
          {t().account.rank({ place: place() })}
        </button>
      </p>
      <p class="muted">{t().account.role({ role: 'member' })}</p>
    </section>
  );
}

/** The route loader in `routes.ts` loaded both namespaces, so neither child waits. */
export function ComponentsDemo(): Element {
  return (
    <div class="grid">
      <Cart />
      <Profile />
    </div>
  );
}
