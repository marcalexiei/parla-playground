<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import type { Rich as Parts } from '@parlajs/svelte';

  import { PARLA_URL, YEAR } from '../footer.ts';
  import { common } from '../parla/namespaces/common.js';

  import Rich from './Rich.svelte';

  const messages = useParla([common]);
  const t = $derived(await messages.t);
</script>

{#snippet link(children: Parts)}<a href={PARLA_URL}><Rich value={children} /></a>{/snippet}

<footer class="footer">
  <Rich
    value={t.common.footer({ year: YEAR, link: (children) => ({ snippet: link, children }) })} />
  <small>{t.common.translations()}</small>
</footer>
