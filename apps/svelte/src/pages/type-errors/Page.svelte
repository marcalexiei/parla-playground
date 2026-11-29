<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import { fileSource } from '@playground/kit/sources.ts';

  import { shell } from '../../parla/namespaces/shell.js';
  import Scenario from '../../Scenario.svelte';

  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  const sources = $derived([
    fileSource('examples.ts', async () => import('./examples.ts?raw')),
    fileSource('checkout.d.ts', async () => import('../../parla/namespaces/checkout.d.ts?raw')),
  ]);
</script>

<Scenario title={t.shell.pages.typeErrors.title()} intro={t.shell.pages.typeErrors.intro()} {sources} />
