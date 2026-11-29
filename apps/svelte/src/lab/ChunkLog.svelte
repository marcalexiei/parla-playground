<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { clearChunks, lab } from '@playground/kit/lab.ts';
  import { milliseconds } from '@playground/kit/locale.ts';

  import { fromStore } from '../fromStore.ts';
  import { shell } from '../parla/namespaces/shell.js';

  /** Every chunk fetched this visit, newest first, with what asked for it. */
  const { onclose }: { onclose: () => void } = $props();
  const messages = useParla([shell]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  const labState = fromStore(lab);
</script>

<section class="chunk-log" aria-label={t.shell.lab.log()} data-no-flash>
  <header>
    <h2>{t.shell.lab.log()}</h2>
    <button type="button" onclick={clearChunks}>{t.shell.lab.clear()}</button>
    <button type="button" onclick={onclose}>{t.shell.lab.close()}</button>
  </header>
  {#if labState.current.chunks.length === 0}
    <p class="muted">{t.shell.lab.empty()}</p>
  {:else}
    <ol dir="ltr">
      {#each labState.current.chunks.toReversed() as chunk (chunk.id)}
        <li class={{ failed: chunk.failed }}>
          <code>{chunk.locale}/{chunk.namespace}.js</code>
          <span class="cause">{chunk.cause}</span>
          <span class="ms">
            {chunk.ms === undefined
              ? t.shell.lab.pending()
              : milliseconds(locales.locale, chunk.ms)}
          </span>
        </li>
      {/each}
    </ol>
  {/if}
  <p class="muted">{t.shell.lab.fallbacks({ count: labState.current.fallbacksWhileSwitching })}</p>
</section>
