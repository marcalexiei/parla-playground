<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import { common } from '@playground/ui/namespaces/common.js';
  import { Pagination } from '@playground/ui/svelte';

  const TOTAL = 12;

  // The package's own namespace object, used here as the app's own.
  const messages = useParla([common]);
  const t = $derived(await messages.t);
  let page = $state(1);
</script>

<Pagination bind:page total={TOTAL} />
<p class="output">{t.common.pager.status({ page, total: TOTAL })}</p>
