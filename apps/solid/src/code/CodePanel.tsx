import { useParla } from '@parlajs/solid';
import { adapters } from '@showcase/kit/adapters.ts';
import { fileClass } from '@showcase/kit/highlight.ts';
import { legendOpen, saveLegendOpen } from '@showcase/kit/legend.ts';
import type { Source } from '@showcase/kit/sources.ts';
import { createEffect, createMemo, createSignal, For, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { shell } from '../parla/namespaces/shell.js';

import { Code } from './Code.jsx';

/** Tabs of source files, loaded on demand; the last one shows until the next is ready. */
export function CodePanel(props: { readonly sources: ReadonlyArray<Source> }): Element {
  const { t } = useParla([shell]);
  const [tab, setTab] = createSignal(0);
  const [shown, setShown] = createSignal<{ label: string; text: string } | null>(null);
  const active = createMemo(() => props.sources[Math.min(tab(), props.sources.length - 1)], {
    // A locale switch passes new source objects for the same files.
    equals: (before, after) => before.label === after.label,
  });

  createEffect(active, (source) => {
    let live = true;
    const show = async (): Promise<void> => {
      const text = await source.load();
      if (live) {
        setShown({ label: source.label, text });
      }
    };
    void show();
    return (): void => {
      live = false;
    };
  });

  return (
    <>
      <details
        class="code-legend"
        open={legendOpen()}
        onToggle={(event) => {
          saveLegendOpen(event.currentTarget.open);
        }}>
        <summary>{t().shell.code.legend.title()}</summary>
        <ul>
          <li>
            <span class="legend-key line" />
            {t().shell.code.legend.lines()}
          </li>
          <li>
            <span class="legend-key framework-file" />
            {t().shell.code.legend.framework({ framework: adapters.solid.name })}
          </li>
          <li>
            <span class="legend-key ts-file" />
            {t().shell.code.legend.typescript()}
          </li>
          <li>
            <span class="legend-key parla-file" />
            {t().shell.code.legend.parla()}
          </li>
        </ul>
      </details>
      <section class="code-panel" aria-label={t().shell.code.label()} data-no-flash>
        <div class="tabs" role="tablist" dir="ltr">
          <For each={props.sources} keyed={(source) => source.label}>
            {(source, index) => (
              <button
                type="button"
                role="tab"
                aria-selected={source().label === active().label ? 'true' : 'false'}
                class={`tab ${fileClass(source().label)}`}
                onClick={() => {
                  setTab(index());
                }}>
                {source().label}
              </button>
            )}
          </For>
        </div>
        <Show when={shown()} fallback={<pre class="code" />}>
          {(file) => <Code label={file().label} source={file().text} />}
        </Show>
      </section>
    </>
  );
}
