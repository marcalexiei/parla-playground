<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import type { Rich as Parts } from '@parlajs/svelte';
  import { Rich } from '@playground/ui/svelte';

  import { checkout } from '../../parla/namespaces/checkout.js';

  const PRICE = 19.9;
  const delivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

  const messages = useParla([checkout]);
  const t = $derived(await messages.t);
  let count = $state(2);
</script>

{#snippet link(children: Parts)}<a href="#/components"><Rich value={children} /></a>{/snippet}

<section class="card">
  <h2>{t.checkout.title()}</h2>
  <p class="output">{t.checkout.items({ count })}</p>
  <div class="row">
    <button
      type="button"
      aria-label={t.checkout.remove()}
      onclick={() => (count = Math.max(0, count - 1))}>
      −
    </button>
    <button type="button" aria-label={t.checkout.add()} onclick={() => (count += 1)}>+</button>
  </div>
  <p>{t.checkout.total({ amount: count * PRICE })}</p>
  <p>{t.checkout.delivery({ date: delivery })}</p>
  <p class="muted">
    <Rich value={t.checkout.terms({ link: (children) => ({ snippet: link, children }) })} />
  </p>
  <button type="button" class="primary" disabled={count === 0}>{t.checkout.pay()}</button>
</section>
