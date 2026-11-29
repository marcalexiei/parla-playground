<script lang="ts">
  import type { Rich } from '@parlajs/svelte';

  import Self from './Rich.svelte';

  const { value }: { value: Rich } = $props();
</script>

{#if typeof value === 'string'}{value}{:else if 'snippet' in value}{@render value.snippet(value.children)}{:else}{#each value as part}<Self value={part} />{/each}{/if}
