import { useLocale, useParla } from '@parlajs/solid';
import { DELAYS, lab, updateLab } from '@showcase/kit/lab.ts';
import { localeName, seconds } from '@showcase/kit/locale.ts';
import { createSignal, For, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { fromStore } from '../fromStore.js';
import { shell } from '../parla/namespaces/shell.js';

import { ChunkLog } from './ChunkLog.jsx';

/** The locale switch, made visible: the pickers, its status, a chunk delay, and the chunk log. */
export function LabBar(props: { readonly children: Element }): Element {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  const state = fromStore(lab);
  const [open, setOpen] = createSignal(false);
  const loading = (): boolean => state().chunks.some((chunk) => chunk.ms === undefined);

  const status = (): string => {
    const { switching } = state();
    const current = localeName(locale(), locale());
    return switching
      ? t().shell.lab.switching({ locale: localeName(switching, locale()), current })
      : t().shell.lab.showing({ locale: current });
  };

  return (
    <div class="lab-bar" data-switching={state().switching ? '' : undefined}>
      <div class="lab-pickers">{props.children}</div>
      <p class="lab-status" role="status">
        <span class={state().switching ? 'spinner' : 'dot'} aria-hidden="true" />
        {status()}
      </p>
      <div class="lab-controls">
        <label>
          {t().shell.lab.delay()}
          <select
            onChange={(event) => {
              updateLab({ delay: Number(event.currentTarget.value) });
            }}>
            <For each={DELAYS}>
              {(value) => (
                <option value={value} selected={value === state().delay}>
                  {seconds(locale(), value)}
                </option>
              )}
            </For>
          </select>
        </label>
        <label class="check">
          <input
            type="checkbox"
            checked={state().highlight}
            onChange={(event) => {
              updateLab({ highlight: event.currentTarget.checked });
            }}
          />
          {t().shell.lab.highlight()}
        </label>
        <button
          type="button"
          aria-expanded={open() ? 'true' : 'false'}
          onClick={() => {
            setOpen((wasOpen) => !wasOpen);
          }}>
          <Show when={loading()}>
            <span class="spinner" aria-hidden="true" />
          </Show>
          {t().shell.lab.chunks({ count: state().chunks.length })}
        </button>
      </div>
      <Show when={open()}>
        <ChunkLog
          onClose={() => {
            setOpen(false);
          }}
        />
      </Show>
    </div>
  );
}
