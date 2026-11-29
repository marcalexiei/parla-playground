import { useLocale, useParla } from '@parlajs/solid';
import { clearChunks, lab } from '@playground/kit/lab.ts';
import { milliseconds } from '@playground/kit/locale.ts';
import { For, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { fromStore } from '../fromStore.js';
import { shell } from '../parla/namespaces/shell.js';

/** Every chunk fetched this visit, newest first, with what asked for it. */
export function ChunkLog(props: { readonly onClose: () => void }): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  const state = fromStore(lab);
  return (
    <section class="chunk-log" aria-label={t().shell.lab.log()} data-no-flash>
      <header>
        <h2>{t().shell.lab.log()}</h2>
        <button type="button" onClick={clearChunks}>
          {t().shell.lab.clear()}
        </button>
        <button
          type="button"
          onClick={() => {
            props.onClose();
          }}>
          {t().shell.lab.close()}
        </button>
      </header>
      <Show
        when={state().chunks.length > 0}
        fallback={<p class="muted">{t().shell.lab.empty()}</p>}>
        <ol dir="ltr">
          <For each={state().chunks.toReversed()} keyed={(chunk) => chunk.id}>
            {(chunk) => (
              <li class={{ failed: chunk().failed }}>
                <code>
                  {chunk().locale}/{chunk().namespace}.js
                </code>
                <span class="cause">{chunk().cause}</span>
                <span class="ms">
                  {chunk().ms === undefined
                    ? t().shell.lab.pending()
                    : milliseconds(locale(), chunk().ms ?? 0)}
                </span>
              </li>
            )}
          </For>
        </ol>
      </Show>
      <p class="muted">{t().shell.lab.fallbacks({ count: state().fallbacksWhileSwitching })}</p>
    </section>
  );
}
