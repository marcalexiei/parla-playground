import { useLocale, useParla } from '@parlajs/solid';
import type { Translations } from '@parlajs/solid';
import { createEffect, createSignal, For, Loading, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { reviews } from './parla/namespaces/reviews.js';
import { shop } from './parla/namespaces/shop.js';

function Cart(props: { readonly t: Translations<typeof shop>; readonly count: number }): Element {
  return <p id="items">{props.t.shop.items({ count: props.count })}</p>;
}

function Reviews(): Element {
  const { t } = useParla([reviews]);
  return (
    <section id="reviews">
      <h2>{t().reviews.heading({ count: 12 })}</h2>
      <p>{t().reviews.note()}</p>
      <p>{t().reviews.date({ when: new Date(2026, 10, 29) })}</p>
    </section>
  );
}

export function App(): Element {
  const { t } = useParla([shop]);
  const { locale, locales, setLocale } = useLocale();
  const [count, setCount] = createSignal(1);
  const [open, setOpen] = createSignal(false);
  createEffect(locale, (lang) => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  });
  return (
    <>
      <nav>
        <For each={locales()}>
          {(each) => (
            <button
              disabled={each === locale()}
              onClick={() => {
                void setLocale(each);
              }}>
              {each}
            </button>
          )}
        </For>
      </nav>
      <h1>{t().shop.title({ framework: 'Solid' })}</h1>
      <p id="welcome">{t().shop.welcome({ name: 'Ada' })}</p>
      <Cart t={t()} count={count()} />
      <div class="actions">
        <button
          id="add"
          onClick={() => {
            setCount((prev) => prev + 1);
          }}>
          {t().shop.add()}
        </button>
        <button
          id="remove"
          onClick={() => {
            setCount((prev) => Math.max(0, prev - 1));
          }}>
          {t().shop.remove()}
        </button>
        <button
          id="toggle"
          onClick={() => {
            setOpen(!open());
          }}>
          {t().shop.reviews({ open: String(open()) })}
        </button>
      </div>
      <p id="terms">{t().shop.terms({ terms: (children) => <a href="#terms">{children}</a> })}</p>
      <Show when={open()}>
        <Loading fallback={<p id="loading">…</p>}>
          <Reviews />
        </Loading>
      </Show>
    </>
  );
}
