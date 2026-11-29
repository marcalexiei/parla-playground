<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { adapters } from '@playground/kit/adapters.ts';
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
    fileSource('parla.ts', async () => import('../../parla.ts?raw')),
    fileSource('markup.svelte', async () => import('../../markup.svelte?raw')),
    typesSource('richText'),
    ...catalogSources('rich-text', locales.locale),
  ]);
</script>

<Scenario title={t.shell.pages.richText.title()} intro={t.shell.pages.richText.intro({ framework: adapters.svelte.name })} {sources}>
  <Demo />
</Scenario>
