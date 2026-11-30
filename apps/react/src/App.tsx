import { useParla } from '@parlajs/react';
import { adapters } from '@playground/kit/adapters.ts';
import { lab } from '@playground/kit/lab.ts';
import { indexHref } from '@playground/kit/links.ts';
import { switchLocale } from '@playground/kit/locale.ts';
import { pageHref, pageIds } from '@playground/kit/pages.ts';
import type { PageId } from '@playground/kit/pages.ts';
import { common } from '@playground/ui/namespaces/common.js';
import { Footer, LocaleSwitcher } from '@playground/ui/react';
import { useEffect } from 'react';
import type { ReactNode } from 'react';

import { LabBar } from './lab/LabBar.js';
import { parla } from './parla.js';
import { shell } from './parla/namespaces/shell.js';
import { router } from './router.js';
import { useStore } from './useStore.js';

const { name } = adapters.react;

export function App(): ReactNode {
  const { t } = useParla([shell, common]);
  const { id, page, pending } = useStore(router, (state) => state);
  const { Page } = page;
  const switching = useStore(lab, (state) => state.switching);
  const labels: Record<PageId, string> = {
    home: t.shell.nav.home(),
    plurals: t.shell.nav.plurals(),
    select: t.shell.nav.select(),
    formatting: t.shell.nav.formatting(),
    richText: t.shell.nav.richText(),
    lazy: t.shell.nav.lazy(),
    fallbacks: t.shell.nav.fallbacks(),
    components: t.shell.nav.components(),
    sharedPackage: t.shell.nav.sharedPackage(),
    typeErrors: t.shell.nav.typeErrors(),
  };
  const title = `${t.common.app.title()} · ${name}`;

  useEffect(() => {
    document.title = id === 'home' ? title : `${labels[id]} · ${title}`;
  });

  return (
    <div className="app">
      <header className="header">
        <a className="brand" href={pageHref('home')}>
          {/* The mark only: the title beside it is translated, the logo's wordmark is not. */}
          <img
            className="brand-mark"
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt=""
            width={40}
            height={40}
          />
          <span className="brand-text">
            <span className="brand-title">
              {t.common.app.title()} <span className="badge">{name}</span>
            </span>
            <span className="brand-tagline">{t.common.app.tagline()}</span>
          </span>
        </a>
        <a className="index-link" href={indexHref}>
          {t.shell.adapters()}
        </a>
        <LocaleSwitcher
          pending={switching}
          onSelect={(locale) => {
            void switchLocale(parla, locale);
          }}
        />
      </header>
      <LabBar />
      <div className="layout">
        <nav className="nav" aria-label={t.shell.nav.label()}>
          <ul>
            {pageIds.map((route) => (
              <li key={route}>
                <a
                  href={pageHref(route)}
                  aria-current={route === id ? 'page' : undefined}
                  aria-busy={route === pending}>
                  {labels[route]}
                  {route === pending && (
                    <span className="spinner" role="status" aria-label={t.common.loading()} />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main className="main" aria-busy={pending !== null}>
          <Page />
        </main>
      </div>
      <Footer />
    </div>
  );
}
