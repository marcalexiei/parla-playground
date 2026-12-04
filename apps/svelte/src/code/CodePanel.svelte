<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import { adapters } from '@showcase/kit/adapters.ts';
  import { fileClass } from '@showcase/kit/highlight.ts';
  import { legendOpen, saveLegendOpen } from '@showcase/kit/legend.ts';
  import type { Source } from '@showcase/kit/sources.ts';

  import { shell } from '../parla/namespaces/shell.js';

  import Code from './Code.svelte';

  /** Tabs of source files, loaded on demand; the last one shows until the next is ready. */
  const { sources }: { sources: ReadonlyArray<Source> } = $props();
  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  let tab = $state(0);
  let shown = $state.raw<{ label: string; text: string } | null>(null);
  const active = $derived(sources[Math.min(tab, sources.length - 1)]);
  // A locale switch passes new source objects for the same files.
  const label = $derived(active?.label);
  // State, not a call: Svelte would reapply the call's first value whenever `t` changes.
  let legend = $state(legendOpen());

  $effect(() => {
    const source = sources.find((each) => each.label === label);
    let live = true;
    void (async (): Promise<void> => {
      const text = await source?.load();
      if (live) {
        shown = source && text !== undefined ? { label: source.label, text } : null;
      }
    })();
    return (): void => {
      live = false;
    };
  });
</script>

<details
  class="code-legend"
  bind:open={legend}
  ontoggle={(event) => {
    saveLegendOpen(event.currentTarget.open);
  }}>
  <summary>{t.shell.code.legend.title()}</summary>
  <ul>
    <li><span class="legend-key line"></span>{t.shell.code.legend.lines()}</li>
    <li>
      <span class="legend-key framework-file"></span>{t.shell.code.legend.framework({
        framework: adapters.svelte.name,
      })}
    </li>
    <li><span class="legend-key ts-file"></span>{t.shell.code.legend.typescript()}</li>
    <li><span class="legend-key parla-file"></span>{t.shell.code.legend.parla()}</li>
  </ul>
</details>
<section class="code-panel" aria-label={t.shell.code.label()} data-no-flash>
  <div class="tabs" role="tablist" dir="ltr">
    {#each sources as source, index (source.label)}
      <button
        type="button"
        role="tab"
        aria-selected={source.label === label}
        class={['tab', fileClass(source.label)]}
        onclick={() => (tab = index)}>
        {source.label}
      </button>
    {/each}
  </div>
  {#if shown === null}<pre class="code"></pre>{:else}<Code label={shown.label} source={shown.text} />{/if}
</section>
