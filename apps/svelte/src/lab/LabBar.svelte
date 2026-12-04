<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { DELAYS, lab, updateLab } from '@showcase/kit/lab.ts';
  import { localeName, seconds } from '@showcase/kit/locale.ts';
  import type { Snippet } from 'svelte';

  import { fromStore } from '../fromStore.ts';
  import { shell } from '../parla/namespaces/shell.js';

  import ChunkLog from './ChunkLog.svelte';

  const { children }: { children: Snippet } = $props();
  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  const locale = $derived(locales.locale);
  const labState = fromStore(lab);
  const { switching, delay, highlight, chunks } = $derived(labState.current);
  const loading = $derived(chunks.some((chunk) => chunk.ms === undefined));
  let open = $state(false);
</script>

<!-- The locale switch, made visible: the pickers, its status, a chunk delay, and the chunk log. -->
<div class="lab-bar" data-switching={switching ? '' : undefined}>
  <div class="lab-pickers">{@render children()}</div>
  <p class="lab-status" role="status">
    <span class={switching ? 'spinner' : 'dot'} aria-hidden="true"></span>
    {switching
      ? t.shell.lab.switching({
          locale: localeName(switching, locale),
          current: localeName(locale, locale),
        })
      : t.shell.lab.showing({ locale: localeName(locale, locale) })}
  </p>
  <div class="lab-controls">
    <label>
      {t.shell.lab.delay()}
      <select bind:value={() => delay, (value) => updateLab({ delay: value })}>
        {#each DELAYS as value (value)}
          <option {value}>{seconds(locale, value)}</option>
        {/each}
      </select>
    </label>
    <label class="check">
      <input
        type="checkbox"
        bind:checked={() => highlight, (checked) => updateLab({ highlight: checked })} />
      {t.shell.lab.highlight()}
    </label>
    <button type="button" aria-expanded={open} onclick={() => (open = !open)}>
      {#if loading}<span class="spinner" aria-hidden="true"></span>{/if}
      {t.shell.lab.chunks({ count: chunks.length })}
    </button>
  </div>
  {#if open}
    <ChunkLog onclose={() => (open = false)} />
  {/if}
</div>
