import { useLocale, useParla } from '@parlajs/solid';
import { sourceOf } from '@playground/kit/catalogs.ts';
import { localeName } from '@playground/kit/locale.ts';
import { createMemo, For, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { catalog } from '../../parla/catalog.js';
import { fallbacks } from '../../parla/namespaces/fallbacks.js';

export function FallbacksDemo(): Element {
  const { t } = useParla([fallbacks]);
  const { locale } = useLocale();
  const rows = createMemo(() => {
    const chain = [locale(), ...(catalog.fallbacks?.[locale()] ?? [])];
    const texts = t().fallbacks;
    return [
      { key: 'welcome', text: texts.welcome() },
      { key: 'cart', text: texts.cart() },
      { key: 'shipping', text: texts.shipping() },
      { key: 'returns', text: texts.returns() },
      { key: 'support', text: texts.support() },
    ].map((row) => ({ ...row, source: sourceOf(row.key, chain) }));
  });
  return (
    <ul class="values">
      <For each={rows()} keyed={(row) => row.key}>
        {(row) => (
          <li class="fallback-row">
            <code dir="ltr">{row().key}</code>
            <span>{row().text}</span>
            <Show
              when={row().source === locale()}
              fallback={
                <span class="badge warn">
                  {t().fallbacks.legend.fallback({ locale: localeName(row().source, locale()) })}
                </span>
              }>
              <span class="badge">{t().fallbacks.legend.own()}</span>
            </Show>
          </li>
        )}
      </For>
    </ul>
  );
}
