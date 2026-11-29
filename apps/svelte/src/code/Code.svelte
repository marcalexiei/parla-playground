<script lang="ts">
  import { highlight } from '@playground/kit/highlight.ts';
  import type { Line } from '@playground/kit/highlight.ts';

  const { source }: { source: string } = $props();
</script>

{#snippet tokens(line: Line)}
  {#each line.tokens as { start, kind, text } (start)}
    {#if kind}<span class={`tok-${kind}`}>{text}</span>{:else}{text}{/if}
  {/each}
{/snippet}

<pre class="code" dir="ltr" translate="no"><code
    >{#each highlight(source) as line (line.number)}<span
        >{#if line.error === undefined}{@render tokens(line)}{:else}<span class="error-line"
            >{@render tokens(line)}</span
          >{'\n'}<span class="error-message">{line.error}</span>{/if}{'\n'}</span
      >{/each}</code
  ></pre>
