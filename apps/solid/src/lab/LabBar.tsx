import { useLocale, useParla } from '@parlajs/solid';
import { DELAYS, lab, updateLab } from '@playground/kit/lab.ts';
import { localeName, milliseconds } from '@playground/kit/locale.ts';
import { createSignal, For, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { fromStore } from '../fromStore.js';
import { shell } from '../parla/namespaces/shell.js';

import { ChunkLog } from './ChunkLog.jsx';

/** The locale switch, made visible: its status, a chunk delay, and the chunk log. */
export function LabBar(): Element {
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
              {(ms) => (
                <option value={ms} selected={ms === state().delay}>
                  {ms === 0 ? t().shell.lab.off() : milliseconds(locale(), ms)}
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
