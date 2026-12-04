<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import type { Locale } from '@parlajs/svelte';

  import { ownName } from '../ownName.ts';
  import { common } from '../parla/namespaces/common.js';

  interface Props {
    /** The locale being loaded, if any. */
    pending?: Locale | null;
    onselect: (locale: Locale) => void;
  }

  const { pending = null, onselect }: Props = $props();
  const locales = useLocale();
  const messages = useParla([common]);
  const t = $derived(await messages.t);
</script>

<div class="picker locale-switcher">
  <button
    type="button"
    popovertarget="locales"
    lang={locales.locale}
    aria-label={`${ownName(locales.locale)}, ${t.common.locale.label()}`}
    aria-busy={pending !== null}
    class={{ pending: pending !== null }}>
    {ownName(locales.locale)}
  </button>
  <ul id="locales" popover="auto">
    {#each locales.locales as option (option)}
      <li>
        <button
          type="button"
          lang={option}

          aria-current={option === locales.locale ? 'true' : undefined}
          aria-busy={option === pending ? 'true' : undefined}
          popovertarget="locales"
          popovertargetaction="hide"
          onclick={() => onselect(option)}>
          {ownName(option)}
        </button>
      </li>
    {/each}
  </ul>
</div>
