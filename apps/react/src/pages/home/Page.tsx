import { useParla } from '@parlajs/react';
import { adapters } from '@showcase/kit/adapters.ts';
import { pageHref } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';
import type { ReactNode } from 'react';

import { shell } from '../../parla/namespaces/shell.js';

export function Page(): ReactNode {
  const { t } = useParla([shell]);
  const cards: Array<[PageId, string, ReactNode]> = [
    ['plurals', t.shell.pages.plurals.title(), t.shell.pages.plurals.intro()],
    ['select', t.shell.pages.select.title(), t.shell.pages.select.intro()],
    ['formatting', t.shell.pages.formatting.title(), t.shell.pages.formatting.intro()],
    [
      'richText',
      t.shell.pages.richText.title(),
      t.shell.pages.richText.intro({ framework: adapters.react.name }),
    ],
    ['lazy', t.shell.pages.lazy.title(), t.shell.pages.lazy.intro()],
    ['fallbacks', t.shell.pages.fallbacks.title(), t.shell.pages.fallbacks.intro()],
    ['components', t.shell.pages.components.title(), t.shell.pages.components.intro()],
    ['sharedPackage', t.shell.pages.sharedPackage.title(), t.shell.pages.sharedPackage.intro()],
    ['typeErrors', t.shell.pages.typeErrors.title(), t.shell.pages.typeErrors.intro()],
  ];
  return (
    <article className="scenario home">
      <h1>{t.shell.home.title()}</h1>
      <p className="intro">{t.shell.home.intro()}</p>
      <p className="callout">{t.shell.home.try()}</p>
      <h2>{t.shell.home.cards({ count: cards.length })}</h2>
      <ul className="cards">
        {cards.map(([id, title, intro]) => (
          <li key={id}>
            <a href={pageHref(id)}>
              <span className="head" data-page={id}>
                <strong>{title}</strong>
              </span>
              <span className="body">{intro}</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
