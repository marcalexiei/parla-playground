<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { FALLBACKS_BUILD } from '@playground/kit/catalogs.ts';
  import { catalogSources, fileSource, textSource } from '@playground/kit/sources.ts';

  import { shell } from '../../parla/namespaces/shell.js';
  import Scenario from '../../Scenario.svelte';

  import Demo from './Demo.svelte';

  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  const sources = $derived([
    fileSource('Demo.svelte', async () => import('./Demo.svelte?raw')),
    ...catalogSources('fallbacks', locales.locale === 'en' ? 'de' : locales.locale),
    textSource('parla build', FALLBACKS_BUILD),
  ]);
</script>

<Scenario title={t.shell.pages.fallbacks.title()} intro={t.shell.pages.fallbacks.intro()} {sources}>
  <Demo />
</Scenario>
