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

  const { pending, onselect }: Props = $props();
  const locales = useLocale();
  const messages = useParla([common]);
  const t = $derived(await messages.t);
</script>

<div class="locale-switcher" role="group" aria-label={t.common.locale.label()}>
  {#each locales.locales as option (option)}
    <button
      type="button"
      lang={option}
      aria-pressed={option === locales.locale}
      aria-busy={option === pending}
      class={{ pending: option === pending }}
      onclick={() => onselect(option)}>
      {ownName(option)}
    </button>
  {/each}
</div>
