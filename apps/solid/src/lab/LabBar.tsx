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
      ? t().shell.lab.switching({ locale: localeName(switching, locale()) })
      : t().shell.lab.showing({ locale: current });
  };
  const waiting = (): string => t().shell.lab.waiting({ current: localeName(locale(), locale()) });

  return (
    <div class="lab-bar" data-switching={state().switching ? '' : undefined}>
      <div class="lab-pickers">{props.children}</div>
      <p class="lab-status" role="status">
        <Show when={state().switching} fallback={<span class="dot" aria-hidden="true" />}>
          <span class="tip" tabindex="0" role="img" aria-label={waiting()} data-tip={waiting()}>
            <span class="spinner" />
          </span>
        </Show>
        {status()}
      </p>
      <div class="lab-controls">
        <div class="picker delay">
          {t().shell.lab.delay()}
          <button
            type="button"
            popovertarget="delays"
            aria-label={`${seconds(locale(), state().delay)}, ${t().shell.lab.delay()}`}>
            {seconds(locale(), state().delay)}
          </button>
          <ul id="delays" popover="auto">
            <For each={DELAYS}>
              {(value) => (
                <li>
                  <button
                    type="button"
                    popovertarget="delays"

                    popovertargetaction="hide"

                    aria-current={value === state().delay ? 'true' : undefined}
                    onClick={() => {
                      updateLab({ delay: value });
                    }}>
                    {seconds(locale(), value)}
                  </button>
                </li>
              )}
            </For>
          </ul>
        </div>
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
