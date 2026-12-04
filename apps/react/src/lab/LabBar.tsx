import { useLocale, useParla } from '@parlajs/react';
import { DELAYS, lab, updateLab } from '@showcase/kit/lab.ts';
import { integer, localeName, seconds } from '@showcase/kit/locale.ts';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { shell } from '../parla/namespaces/shell.js';
import { useStore } from '../useStore.js';

import { ChunkLog } from './ChunkLog.js';

/** The locale switch, made visible: the pickers, its status, a chunk delay, and the chunk log. */
export function LabBar({ children }: { readonly children: ReactNode }): ReactNode {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  const switching = useStore(lab, (state) => state.switching);
  const delay = useStore(lab, (state) => state.delay);
  const highlight = useStore(lab, (state) => state.highlight);
  const chunks = useStore(lab, (state) => state.chunks);
  const [open, setOpen] = useState(false);
  const loading = chunks.some((chunk) => chunk.ms === undefined);
  const current = localeName(locale, locale);
  const waiting =
    switching && t.shell.lab.waiting({ locale: localeName(switching, locale), current });

  return (
    <div className="lab-bar" data-switching={switching ? '' : undefined}>
      <div className="lab-pickers">{children}</div>
      <p className="lab-status" role="status">
        {waiting ? (
          <span className="tip" tabIndex={0} role="img" aria-label={waiting} data-tip={waiting}>
            <span className="spinner" />
          </span>
        ) : (
          <span className="dot" aria-hidden="true" />
        )}
        {t.shell.lab.showing({ locale: current })}
      </p>
      <div className="lab-controls">
        <div className="picker delay">
          {t.shell.lab.delay()}
          <button
            type="button"
            popoverTarget="delays"
            aria-label={`${seconds(locale, delay)}, ${t.shell.lab.delay()}`}>
            {seconds(locale, delay)}
          </button>
          <ul id="delays" popover="auto">
            {DELAYS.map((value) => (
              <li key={value}>
                <button
                  type="button"
                  popoverTarget="delays"

                  popoverTargetAction="hide"

                  aria-current={value === delay ? 'true' : undefined}
                  onClick={() => {
                    updateLab({ delay: value });
                  }}>
                  {seconds(locale, value)}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <label className="check">
          <input
            type="checkbox"
            checked={highlight}
            onChange={(event) => {
              updateLab({ highlight: event.target.checked });
            }}
          />
          {t.shell.lab.highlight()}
        </label>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => {
            setOpen((wasOpen) => !wasOpen);
          }}>
          <span className={loading ? 'spinner' : 'dot'} aria-hidden="true" />
          {t.shell.lab.chunks()}
          <span className="count">{integer(locale, chunks.length)}</span>
        </button>
      </div>
      {open && (
        <ChunkLog
          onClose={() => {
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
