<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import type { Source } from '@playground/kit/sources.ts';

  import { shell } from '../parla/namespaces/shell.js';

  import Code from './Code.svelte';

  /** Tabs of source files, loaded on demand; the last one shows until the next is ready. */
  const { sources }: { sources: ReadonlyArray<Source> } = $props();
  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  let tab = $state(0);
  let text = $state.raw<string | null>(null);
  const active = $derived(sources[Math.min(tab, sources.length - 1)]);
  // A locale switch passes new source objects for the same files.
  const label = $derived(active?.label);

  $effect(() => {
    const source = sources.find((each) => each.label === label);
    let live = true;
    void (async (): Promise<void> => {
      const loaded = await source?.load();
      if (live) {
        text = loaded ?? null;
      }
    })();
    return (): void => {
      live = false;
    };
  });
</script>

<section class="code-panel" aria-label={t.shell.code.label()} data-no-flash>
  <div class="tabs" role="tablist" dir="ltr">
    {#each sources as source, index (source.label)}
      <button
        type="button"
        role="tab"
        aria-selected={source.label === label}
        class="tab"
        onclick={() => (tab = index)}>
        {source.label}
      </button>
    {/each}
  </div>
  {#if text === null}<pre class="code"></pre>{:else}<Code source={text} />{/if}
</section>
