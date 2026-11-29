<script lang="ts">
  import { countFallback } from '@playground/kit/lab.ts';
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';

  /** A boundary's `pending` content that counts itself when it shows during a locale switch. */
  const { children }: { children: Snippet } = $props();

  onMount(countFallback);
</script>

<div class="loading" role="status">
  <span class="spinner" aria-hidden="true"></span>
  {@render children()}
</div>
