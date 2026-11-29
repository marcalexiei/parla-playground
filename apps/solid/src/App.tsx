import { useParla } from '@parlajs/solid';
import { adapters } from '@playground/kit/adapters.ts';
import { lab } from '@playground/kit/lab.ts';
import { indexHref } from '@playground/kit/links.ts';
import { switchLocale } from '@playground/kit/locale.ts';
import { pageHref, pageIds } from '@playground/kit/pages.ts';
import type { PageId } from '@playground/kit/pages.ts';
import { common } from '@playground/ui/namespaces/common.js';
import { Footer, LocaleSwitcher } from '@playground/ui/solid';
import { dynamic } from '@solidjs/web';
import { createEffect, createMemo, For, Show } from 'solid-js';
import type { Element } from 'solid-js';

import { fromStore } from './fromStore.js';
import { LabBar } from './lab/LabBar.jsx';
import { parla } from './parla.jsx';
import { shell } from './parla/namespaces/shell.js';
import { router } from './router.js';

const { name } = adapters.solid;

export function App(): Element {
  const { t } = useParla([shell, common]);
  const route = fromStore(router);
  const state = fromStore(lab);
  const Page = dynamic(createMemo(() => route().page.Page));
  const labels = createMemo<Record<PageId, string>>(() => ({
    home: t().shell.nav.home(),
    plurals: t().shell.nav.plurals(),
    select: t().shell.nav.select(),
    formatting: t().shell.nav.formatting(),
    richText: t().shell.nav.richText(),
    lazy: t().shell.nav.lazy(),
    fallbacks: t().shell.nav.fallbacks(),
    typedProps: t().shell.nav.typedProps(),
    sharedPackage: t().shell.nav.sharedPackage(),
    typeErrors: t().shell.nav.typeErrors(),
  }));
  const title = (): string => `${t().common.app.title()} · ${name}`;

  createEffect(
    () => (route().id === 'home' ? title() : `${labels()[route().id]} · ${title()}`),
    (text) => {
      document.title = text;
    },
  );

  return (
    <div class="app">
      <header class="header">
        <a class="brand" href={pageHref('home')}>
          {/* The mark only: the title beside it is translated, the logo's wordmark is not. */}
          <img
            class="brand-mark"
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt=""
            width={40}
            height={40}
          />
          <span class="brand-text">
            <span class="brand-title">
              {t().common.app.title()} <span class="badge">{name}</span>
            </span>
            <span class="brand-tagline">{t().common.app.tagline()}</span>
          </span>
        </a>
        <a class="index-link" href={indexHref}>
          {t().shell.adapters()}
        </a>
        <LocaleSwitcher
          pending={state().switching}
          onSelect={(locale) => {
            void switchLocale(parla, locale);
          }}
        />
      </header>
      <LabBar />
      <div class="layout">
        <nav class="nav" aria-label={t().shell.nav.label()}>
          <ul>
            <For each={pageIds}>
              {(id) => (
                <li>
                  <a
                    href={pageHref(id)}
                    aria-current={id === route().id ? 'page' : undefined}
                    aria-busy={id === route().pending ? 'true' : 'false'}>
                    {labels()[id]}
                    <Show when={id === route().pending}>
                      <span class="spinner" role="status" aria-label={t().common.loading()} />
                    </Show>
                  </a>
                </li>
              )}
            </For>
          </ul>
        </nav>
        <main class="main" aria-busy={route().pending === null ? 'false' : 'true'}>
          <Page />
        </main>
      </div>
      <Footer />
    </div>
  );
}
