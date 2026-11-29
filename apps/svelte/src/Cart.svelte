<script lang="ts">
  import type { Translations } from '@parlajs/svelte';

  import type { shop } from './parla/namespaces/shop.js';

  const { t, count }: { t: Translations<typeof shop>; count: number } = $props();
</script>

<p id="items">{t.shop.items({ count })}</p>
