<script module lang="ts">
  import type { Rich as Parts } from '@parlajs/svelte';
  import { Rich } from '@playground/ui/svelte';

  export { br, code, strong };
</script>

{#snippet strong(children: Parts)}<strong><Rich value={children} /></strong>{/snippet}
{#snippet code(children: Parts)}<code dir="ltr"><Rich value={children} /></code>{/snippet}
{#snippet br(_: Parts)}<br />{/snippet}
