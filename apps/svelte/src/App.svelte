<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import { adapters } from '@playground/kit/adapters.ts';
  import { lab } from '@playground/kit/lab.ts';
  import { indexHref } from '@playground/kit/links.ts';
  import { switchLocale } from '@playground/kit/locale.ts';
  import { pageHref, pageIds } from '@playground/kit/pages.ts';
  import type { PageId } from '@playground/kit/pages.ts';
  import { common } from '@playground/ui/namespaces/common.js';
  import { Footer, LocaleSwitcher } from '@playground/ui/svelte';

  import { fromStore } from './fromStore.ts';
  import LabBar from './lab/LabBar.svelte';
  import { shell } from './parla/namespaces/shell.js';
  import { parla } from './parla.ts';
  import { router } from './router.ts';

  const { name } = adapters.svelte;

  const messages = useParla([shell, common]);
  const t = $derived(await messages.t);
  const labState = fromStore(lab);
  const route = fromStore(router);
  const { id, page, pending } = $derived(route.current);
  const Page = $derived(page.default);
  const labels: Record<PageId, string> = $derived({
    home: t.shell.nav.home(),
    plurals: t.shell.nav.plurals(),
    select: t.shell.nav.select(),
    formatting: t.shell.nav.formatting(),
    richText: t.shell.nav.richText(),
    lazy: t.shell.nav.lazy(),
    fallbacks: t.shell.nav.fallbacks(),
    typedProps: t.shell.nav.typedProps(),
    sharedPackage: t.shell.nav.sharedPackage(),
    typeErrors: t.shell.nav.typeErrors(),
  });
  const title = $derived(`${t.common.app.title()} · ${name}`);
</script>

<svelte:head>
  <title>{id === 'home' ? title : `${labels[id]} · ${title}`}</title>
</svelte:head>

<div class="app">
  <header class="header">
    <a class="brand" href={pageHref('home')}>
      <!-- The mark only: the title beside it is translated, the logo's wordmark is not. -->
      <img
        class="brand-mark"
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt=""
        width={40}
        height={40} />
      <span class="brand-text">
        <span class="brand-title">{t.common.app.title()} <span class="badge">{name}</span></span>
        <span class="brand-tagline">{t.common.app.tagline()}</span>
      </span>
    </a>
    <a class="index-link" href={indexHref}>{t.shell.adapters()}</a>
    <LocaleSwitcher
      pending={labState.current.switching}
      onselect={(locale) => void switchLocale(parla, locale)} />
  </header>
  <LabBar />
  <div class="layout">
    <nav class="nav" aria-label={t.shell.nav.label()}>
      <ul>
        {#each pageIds as each (each)}
          <li>
            <a
              href={pageHref(each)}
              aria-current={each === id ? 'page' : undefined}
              aria-busy={each === pending}>
              {labels[each]}
              {#if each === pending}
                <span class="spinner" role="status" aria-label={t.common.loading()}></span>
              {/if}
            </a>
          </li>
        {/each}
      </ul>
    </nav>
    <main class="main" aria-busy={pending !== null}>
      <Page />
    </main>
  </div>
  <Footer />
</div>
