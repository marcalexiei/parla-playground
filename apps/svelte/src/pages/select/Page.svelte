<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { catalogSources, fileSource } from '@playground/kit/sources.ts';

  import { typesSource } from '../../code/sources.ts';
  import { shell } from '../../parla/namespaces/shell.js';
  import Scenario from '../../Scenario.svelte';

  import Demo from './Demo.svelte';

  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  const sources = $derived([
    fileSource('Demo.svelte', async () => import('./Demo.svelte?raw')),
    fileSource('Choice.svelte', async () => import('./Choice.svelte?raw')),
    typesSource('select'),
    ...catalogSources('select', locales.locale),
  ]);
</script>

<Scenario title={t.shell.pages.select.title()} intro={t.shell.pages.select.intro()} {sources}>
  <Demo />
</Scenario>
