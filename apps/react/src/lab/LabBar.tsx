import { useLocale, useParla } from '@parlajs/react';
import { DELAYS, lab, updateLab } from '@playground/kit/lab.ts';
import { localeName, milliseconds } from '@playground/kit/locale.ts';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { shell } from '../parla/namespaces/shell.js';
import { useStore } from '../useStore.js';

import { ChunkLog } from './ChunkLog.js';

/** The locale switch, made visible: its status, a chunk delay, and the chunk log. */
export function LabBar(): ReactNode {
  const { t } = useParla([shell]);
  const { locale } = useLocale();
  const switching = useStore(lab, (state) => state.switching);
  const delay = useStore(lab, (state) => state.delay);
  const highlight = useStore(lab, (state) => state.highlight);
  const chunks = useStore(lab, (state) => state.chunks);
  const [open, setOpen] = useState(false);
  const loading = chunks.filter((chunk) => chunk.ms === undefined).length;

  return (
    <div className="lab-bar" data-switching={switching ? '' : undefined}>
      <p className="lab-status" role="status">
        {switching ? (
          <span className="spinner" aria-hidden="true" />
        ) : (
          <span className="dot" aria-hidden="true" />
        )}
        {switching
          ? t.shell.lab.switching({
              locale: localeName(switching, locale),
              current: localeName(locale, locale),
            })
          : t.shell.lab.showing({ locale: localeName(locale, locale) })}
      </p>
      <div className="lab-controls">
        <label>
          {t.shell.lab.delay()}
          <select
            value={delay}
            onChange={(event) => {
              updateLab({ delay: Number(event.target.value) });
            }}>
            {DELAYS.map((ms) => (
              <option key={ms} value={ms}>
                {ms === 0 ? t.shell.lab.off() : milliseconds(locale, ms)}
              </option>
            ))}
          </select>
        </label>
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
          {loading > 0 && <span className="spinner" aria-hidden="true" />}
          {t.shell.lab.chunks({ count: chunks.length })}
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
