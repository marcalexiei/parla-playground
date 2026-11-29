<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { sourceOf } from '@playground/kit/catalogs.ts';
  import { localeName } from '@playground/kit/locale.ts';

  import { catalog } from '../../parla/catalog.js';
  import { fallbacks } from '../../parla/namespaces/fallbacks.js';

  const messages = useParla([fallbacks]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  const locale = $derived(locales.locale);
  const chain = $derived([locale, ...(catalog.fallbacks?.[locale] ?? [])]);
  const rows: Array<[key: string, text: string]> = $derived([
    ['welcome', t.fallbacks.welcome()],
    ['cart', t.fallbacks.cart()],
    ['shipping', t.fallbacks.shipping()],
    ['returns', t.fallbacks.returns()],
    ['support', t.fallbacks.support()],
  ]);
</script>

<ul class="values">
  {#each rows as [key, text] (key)}
    {@const source = sourceOf(key, chain)}
    <li class="fallback-row">
      <code dir="ltr">{key}</code>
      <span>{text}</span>
      {#if source === locale}
        <span class="badge">{t.fallbacks.legend.own()}</span>
      {:else}
        <span class="badge warn">
          {t.fallbacks.legend.fallback({ locale: localeName(source, locale) })}
        </span>
      {/if}
    </li>
  {/each}
</ul>
