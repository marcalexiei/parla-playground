import { useParla } from '@parlajs/react';
import { adapters } from '@showcase/kit/adapters.ts';
import { fileClass } from '@showcase/kit/highlight.ts';
import { legendOpen, saveLegendOpen } from '@showcase/kit/legend.ts';
import type { Source } from '@showcase/kit/sources.ts';
import { useEffect, useEffectEvent, useState } from 'react';
import type { ReactNode } from 'react';

import { shell } from '../parla/namespaces/shell.js';

import { Code } from './Code.js';

/** Tabs of source files, loaded on demand; the last one shows until the next is ready. */
export function CodePanel({ sources }: { sources: ReadonlyArray<Source> }): ReactNode {
  const { t } = useParla([shell]);
  const [tab, setTab] = useState(0);
  const [legend] = useState(legendOpen);
  const [shown, setShown] = useState<{ label: string; text: string } | null>(null);
  const active = sources[Math.min(tab, sources.length - 1)];

  const { label } = active;
  // Each render passes new source objects, so the effect follows the label and reads the latest.
  const loadActive = useEffectEvent(async (): Promise<string> => active.load());

  useEffect(() => {
    let live = true;
    const show = async (): Promise<void> => {
      const text = await loadActive();
      if (live) {
        setShown({ label, text });
      }
    };
    void show();
    return (): void => {
      live = false;
    };
  }, [label]);

  return (
    <>
      <details
        className="code-legend"
        open={legend}
        onToggle={(event) => {
          saveLegendOpen(event.currentTarget.open);
        }}>
        <summary>{t.shell.code.legend.title()}</summary>
        <ul>
          <li>
            <span className="legend-key line" />
            {t.shell.code.legend.lines()}
          </li>
          <li>
            <span className="legend-key framework-file" />
            {t.shell.code.legend.framework({ framework: adapters.react.name })}
          </li>
          <li>
            <span className="legend-key ts-file" />
            {t.shell.code.legend.typescript()}
          </li>
          <li>
            <span className="legend-key parla-file" />
            {t.shell.code.legend.parla()}
          </li>
        </ul>
      </details>
      <section className="code-panel" aria-label={t.shell.code.label()} data-no-flash>
        <div className="tabs" role="tablist" dir="ltr">
          {sources.map((source, index) => (
            <button
              key={source.label}
              type="button"
              role="tab"
              aria-selected={source === active}
              className={`tab ${fileClass(source.label)}`}
              onClick={() => {
                setTab(index);
              }}>
              {source.label}
            </button>
          ))}
        </div>
        {shown === null ? (
          <pre className="code" />
        ) : (
          <Code label={shown.label} source={shown.text} />
        )}
      </section>
    </>
  );
}
