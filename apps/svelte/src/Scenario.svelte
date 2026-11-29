<script lang="ts">
  import type { Rich as Parts } from '@parlajs/svelte';
  import type { Source } from '@playground/kit/sources.ts';
  import { Rich } from '@playground/ui/svelte';
  import type { Snippet } from 'svelte';

  import CodePanel from './code/CodePanel.svelte';

  interface Props {
    title: string;
    intro: Parts;
    sources: ReadonlyArray<Source>;
    children?: Snippet;
  }

  /** One scenario page: what it shows, the live demo, and the code behind it. */
  const { title, intro, sources, children }: Props = $props();
</script>

<article class="scenario">
  <h1>{title}</h1>
  <p class="intro"><Rich value={intro} /></p>
  {#if children}
    <div class="demo">{@render children()}</div>
  {/if}
  <CodePanel {sources} />
</article>
