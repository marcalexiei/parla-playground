import { useLocale, useParla } from '@parlajs/react';
import { sourceOf } from '@playground/kit/catalogs.ts';
import { localeName } from '@playground/kit/locale.ts';
import type { ReactNode } from 'react';

import { catalog } from '../../parla/catalog.js';
import { fallbacks } from '../../parla/namespaces/fallbacks.js';

export function FallbacksDemo(): ReactNode {
  const { t } = useParla([fallbacks]);
  const { locale } = useLocale();
  const chain = [locale, ...(catalog.fallbacks?.[locale] ?? [])];
  const rows: Array<[string, ReactNode]> = [
    ['welcome', t.fallbacks.welcome()],
    ['cart', t.fallbacks.cart()],
    ['shipping', t.fallbacks.shipping()],
    ['returns', t.fallbacks.returns()],
    ['support', t.fallbacks.support()],
  ];
  return (
    <ul className="values">
      {rows.map(([key, text]) => (
        <li key={key} className="fallback-row">
          <code dir="ltr">{key}</code>
          <span>{text}</span>
          {sourceOf(key, chain) === locale ? (
            <span className="badge">{t.fallbacks.legend.own()}</span>
          ) : (
            <span className="badge warn">
              {t.fallbacks.legend.fallback({ locale: localeName(sourceOf(key, chain), locale) })}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
