<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { DELAYS, lab, updateLab } from '@playground/kit/lab.ts';
  import { localeName, milliseconds } from '@playground/kit/locale.ts';

  import { fromStore } from '../fromStore.ts';
  import { shell } from '../parla/namespaces/shell.js';

  import ChunkLog from './ChunkLog.svelte';

  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  const locale = $derived(locales.locale);
  const labState = fromStore(lab);
  const { switching, delay, highlight, chunks } = $derived(labState.current);
  const loading = $derived(chunks.some((chunk) => chunk.ms === undefined));
  let open = $state(false);
</script>

<!-- The locale switch, made visible: its status, a chunk delay, and the chunk log. -->
<div class="lab-bar" data-switching={switching ? '' : undefined}>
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
      <select bind:value={() => delay, (ms) => updateLab({ delay: ms })}>
        {#each DELAYS as ms (ms)}
          <option value={ms}>{ms === 0 ? t.shell.lab.off() : milliseconds(locale, ms)}</option>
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
