import { useParla } from '@parlajs/solid';
import { adapters } from '@showcase/kit/adapters.ts';
import { pageHref } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';
import { createMemo, For } from 'solid-js';
import type { Element } from 'solid-js';

import { shell } from '../../parla/namespaces/shell.js';

const framework = adapters.solid.name;

export function Page(): Element {
  const { t } = useParla([shell]);
  const cards = createMemo((): Array<[PageId, string, Element]> => {
    const { pages } = t().shell;
    return [
      ['plurals', pages.plurals.title(), pages.plurals.intro()],
      ['select', pages.select.title(), pages.select.intro()],
      ['formatting', pages.formatting.title(), pages.formatting.intro()],
      ['richText', pages.richText.title(), pages.richText.intro({ framework })],
      ['lazy', pages.lazy.title(), pages.lazy.intro()],
      ['fallbacks', pages.fallbacks.title(), pages.fallbacks.intro()],
      ['components', pages.components.title(), pages.components.intro()],
      ['sharedPackage', pages.sharedPackage.title(), pages.sharedPackage.intro()],
      ['typeErrors', pages.typeErrors.title(), pages.typeErrors.intro()],
    ];
  });
  return (
    <article class="scenario home">
      <h1>{t().shell.home.title()}</h1>
      <p class="intro">{t().shell.home.intro()}</p>
      <p class="callout">{t().shell.home.try()}</p>
      <h2>{t().shell.home.cards({ count: cards().length })}</h2>
      <ul class="cards">
        <For each={cards()} keyed={([id]) => id}>
          {(card) => (
            <li>
              <a href={pageHref(card()[0])}>
                <span class="head" data-page={card()[0]}>
                  <strong>{card()[1]}</strong>
                </span>
                <span class="body">{card()[2]}</span>
              </a>
            </li>
          )}
        </For>
      </ul>
    </article>
  );
}
