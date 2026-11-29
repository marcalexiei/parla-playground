<script module lang="ts">
  import type { Rich as Parts } from '@parlajs/svelte';

  import Rich from './Rich.svelte';

  export { strong };
</script>

{#snippet strong(children: Parts)}<strong><Rich value={children} /></strong>{/snippet}
