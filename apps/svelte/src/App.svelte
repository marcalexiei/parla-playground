<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import type { Rich as Parts } from '@parlajs/svelte';

  import Cart from './Cart.svelte';
  import { shop } from './parla/namespaces/shop.js';
  import Reviews from './Reviews.svelte';
  import Rich from './Rich.svelte';

  const locales = useLocale();
  const messages = useParla([shop]);
  const t = $derived(await messages.t);
  let count = $state(1);
  let open = $state(false);

  $effect(() => {
    document.documentElement.lang = locales.locale;
    document.documentElement.dir = locales.locale === 'ar' ? 'rtl' : 'ltr';
  });
</script>

{#snippet link(children: Parts)}<a href="#terms"><Rich value={children} /></a>{/snippet}

<nav>
  {#each locales.locales as each (each)}
    <button disabled={each === locales.locale} onclick={() => locales.setLocale(each)}>{each}</button>
  {/each}
</nav>
<h1>{t.shop.title({ framework: 'Svelte' })}</h1>
<p id="welcome"><Rich value={t.shop.welcome({ name: 'Ada' })} /></p>
<Cart {t} {count} />
<div class="actions">
  <button id="add" onclick={() => (count += 1)}>{t.shop.add()}</button>
  <button id="remove" onclick={() => (count = Math.max(0, count - 1))}>{t.shop.remove()}</button>
  <button id="toggle" onclick={() => (open = !open)}>{t.shop.reviews({ open: String(open) })}</button>
</div>
<p id="terms">
  <Rich value={t.shop.terms({ terms: (children) => ({ snippet: link, children }) })} />
</p>
{#if open}
  <svelte:boundary>
    <Reviews />
    {#snippet pending()}<p id="loading">…</p>{/snippet}
  </svelte:boundary>
{/if}
