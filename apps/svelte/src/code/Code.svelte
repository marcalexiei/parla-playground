<script lang="ts">
  import { highlight } from '@showcase/kit/highlight.ts';
  import type { Line } from '@showcase/kit/highlight.ts';

  const { label, source }: { label: string; source: string } = $props();
</script>

{#snippet tokens(line: Line)}
  {#each line.tokens as { start, kind, text } (start)}
    {#if kind}<span class={`tok-${kind}`}>{text}</span>{:else}{text}{/if}
  {/each}
{/snippet}

<pre class="code" dir="ltr" translate="no"><code
    >{#each highlight(source, label) as line (line.number)}<span
        class={line.parla ? 'parla-line' : undefined}
        >{#if line.error === undefined}{@render tokens(line)}{:else}<span class="error-line"
            >{@render tokens(line)}</span
          >{/if}{'\n'}</span
      >{#if line.error !== undefined}<span class="error-message">{line.error}</span
        >{'\n'}{/if}{/each}</code
  ></pre>
