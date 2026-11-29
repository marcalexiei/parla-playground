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
    fileSource(
      'packages/ui/src/svelte/Pagination.svelte',
      async () => import('../../../../../packages/ui/src/svelte/Pagination.svelte?raw'),
    ),
    fileSource(
      'packages/ui/parla.config.ts',
      async () => import('../../../../../packages/ui/parla.config.ts?raw'),
    ),
    ...catalogSources('common', locales.locale, 'ui'),
  ]);
</script>

<Scenario title={t.shell.pages.sharedPackage.title()} intro={t.shell.pages.sharedPackage.intro()} {sources}>
  <Demo />
</Scenario>
