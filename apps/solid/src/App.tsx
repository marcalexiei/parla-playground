import { useParla } from '@parlajs/solid';
import { adapterIds, adapters } from '@showcase/kit/adapters.ts';
import { lab } from '@showcase/kit/lab.ts';
import { adapterHref, indexHref } from '@showcase/kit/links.ts';
import { switchLocale } from '@showcase/kit/locale.ts';
import { pageHref, pageIds } from '@showcase/kit/pages.ts';
import type { PageId } from '@showcase/kit/pages.ts';
import { common } from '@showcase/ui/namespaces/common.js';
import { Footer, LocaleSwitcher } from '@showcase/ui/solid';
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
    components: t().shell.nav.components(),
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
        <div class="adapters">
          <button type="button" popovertarget="adapters">
            {t().shell.adapters()}
          </button>
          <ul id="adapters" popover="auto">
            <For each={adapterIds}>
              {(adapter) => (
                <li>
                  <a
                    href={adapterHref(adapter, route().id)}
                    data-framework={adapter}
                    aria-current={adapter === 'solid' ? 'true' : 'false'}>
                    {adapters[adapter].name}
                  </a>
                </li>
              )}
            </For>
            <li>
              <a href={indexHref}>{t().shell.index()}</a>
            </li>
          </ul>
        </div>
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
