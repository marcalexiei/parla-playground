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
  const waiting = $derived(t.shell.lab.waiting({ current: localeName(locale, locale) }));
  let open = $state(false);
</script>

<!-- The locale switch, made visible: the pickers, its status, a chunk delay, and the chunk log. -->
<div class="lab-bar" data-switching={switching ? '' : undefined}>
  <div class="lab-pickers">{@render children()}</div>
  <p class="lab-status" role="status">
    {#if switching}
      <span class="tip" tabindex="0" role="img" aria-label={waiting} data-tip={waiting}>
        <span class="spinner"></span>
      </span>
    {:else}
      <span class="dot" aria-hidden="true"></span>
    {/if}
    {switching
      ? t.shell.lab.switching({ locale: localeName(switching, locale) })
      : t.shell.lab.showing({ locale: localeName(locale, locale) })}
  </p>
  <div class="lab-controls">
    <div class="picker delay">
      {t.shell.lab.delay()}
      <button
        type="button"
        popovertarget="delays"
        aria-label={`${seconds(locale, delay)}, ${t.shell.lab.delay()}`}>
        {seconds(locale, delay)}
      </button>
      <ul id="delays" popover="auto">
        {#each DELAYS as value (value)}
          <li>
            <button
              type="button"
              popovertarget="delays"

              popovertargetaction="hide"

              aria-current={value === delay ? 'true' : undefined}
              onclick={() => updateLab({ delay: value })}>
              {seconds(locale, value)}
            </button>
          </li>
        {/each}
      </ul>
    </div>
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
