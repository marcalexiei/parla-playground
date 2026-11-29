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
    fileSource('parla.ts', async () => import('../../parla.ts?raw')),
    fileSource('relative.ts', async () => import('@playground/kit/relative.ts?raw')),
    ...catalogSources('formatting', locales.locale),
  ]);
</script>

<Scenario title={t.shell.pages.formatting.title()} intro={t.shell.pages.formatting.intro()} {sources}>
  <Demo />
</Scenario>
