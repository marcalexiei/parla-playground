<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import { adapterIds, adapters } from '@showcase/kit/adapters.ts';
  import { lab } from '@showcase/kit/lab.ts';
  import { adapterHref, docsHref, indexHref } from '@showcase/kit/links.ts';
  import { switchLocale } from '@showcase/kit/locale.ts';
  import { pageHref, pageIds } from '@showcase/kit/pages.ts';
  import type { PageId } from '@showcase/kit/pages.ts';
  import { common } from '@showcase/ui/namespaces/common.js';
  import { Footer, LocaleSwitcher } from '@showcase/ui/svelte';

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
    components: t.shell.nav.components(),
    sharedPackage: t.shell.nav.sharedPackage(),
    typeErrors: t.shell.nav.typeErrors(),
  });
  const title = $derived(`${t.common.app.title()} · ${name}`);
</script>

<svelte:head>
  <title>{id === 'home' ? title : `${labels[id]} · ${title}`}</title>
</svelte:head>

<div class="app">
  <header class="site-bar">
    <a class="logo" href={docsHref}>
      <img src={`${import.meta.env.BASE_URL}logo-dark.svg`} alt="Parla" width={101} height={40} />
    </a>
    <nav class="site-nav" aria-label="Parla">
      <a href={docsHref}>Docs</a>
      <a href={indexHref} aria-current="true">Showcase</a>
    </nav>
  </header>
  <LabBar>
      <div class="picker adapters">
        <button
          type="button"
          popovertarget="adapters"
          aria-label={`${name}, ${t.shell.adapters()}`}>
          {name}
        </button>
        <ul id="adapters" popover="auto">
          {#each adapterIds as adapter (adapter)}
            <li>
              <a
                href={adapterHref(adapter, id)}
                data-framework={adapter}
                aria-current={adapter === 'svelte' ? 'page' : undefined}>
                {adapters[adapter].name}
              </a>
            </li>
          {/each}
          <li><a href={indexHref}>{t.shell.index()}</a></li>
        </ul>
      </div>
      <LocaleSwitcher
        pending={labState.current.switching}
        onselect={(locale) => void switchLocale(parla, locale)} />
  </LabBar>
  <div class="layout">
    <nav class="nav" aria-label={t.shell.nav.label()}>
      <ul>
        {#each pageIds as each (each)}
          <li>
            <a
              href={pageHref(each)}
              data-page={each}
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
