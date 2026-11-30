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
    fileSource('Cart.svelte', async () => import('./Cart.svelte?raw')),
    fileSource('Profile.svelte', async () => import('./Profile.svelte?raw')),
    typesSource('checkout'),
    ...catalogSources('checkout', locales.locale),
    ...catalogSources('account', locales.locale),
  ]);
</script>

<Scenario title={t.shell.pages.components.title()} intro={t.shell.pages.components.intro()} {sources}>
  <Demo />
</Scenario>
