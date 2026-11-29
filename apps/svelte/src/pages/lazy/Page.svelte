<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { catalogSources, fileSource } from '@playground/kit/sources.ts';

  import { shell } from '../../parla/namespaces/shell.js';
  import Scenario from '../../Scenario.svelte';

  import Demo from './Demo.svelte';

  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  const sources = $derived([
    fileSource('Demo.svelte', async () => import('./Demo.svelte?raw')),
    fileSource('Account.svelte', async () => import('./Account.svelte?raw')),
    fileSource('routes.ts', async () => import('../../routes.ts?raw')),
    fileSource('router.ts', async () => import('@playground/kit/router.ts?raw')),
    ...catalogSources('lazy', locales.locale),
    ...catalogSources('account', locales.locale),
  ]);
</script>

<Scenario title={t.shell.pages.lazy.title()} intro={t.shell.pages.lazy.intro()} {sources}>
  <Demo />
</Scenario>
