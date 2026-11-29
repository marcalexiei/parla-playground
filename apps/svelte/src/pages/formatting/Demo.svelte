<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';
  import { onMount } from 'svelte';

  import { formatting } from '../../parla/namespaces/formatting.js';

  const CURRENCIES = ['EUR', 'USD', 'JPY', 'GBP'];

  const messages = useParla([formatting]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  let amount = $state(1234.5);
  let currency = $state('EUR');
  let days = $state(1);
  let now = $state.raw(new Date());
  const currencies = $derived(new Intl.DisplayNames([locales.locale], { type: 'currency' }));

  onMount(() => {
    const id = setInterval(() => {
      now = new Date();
    }, 1000);
    return (): void => {
      clearInterval(id);
    };
  });
</script>

<div class="controls">
  <label>
    {t.formatting.input.amount()}
    <input type="number" step="0.01" bind:value={() => amount, (value) => (amount = value ?? 0)} />
  </label>
  <label>
    {t.formatting.input.currency()}
    <select bind:value={currency}>
      {#each CURRENCIES as code (code)}
        <option value={code}>{currencies.of(code)}</option>
      {/each}
    </select>
  </label>
  <label>
    {t.formatting.input.days()} <code dir="ltr">{days}</code>
    <input type="range" min={-7} max={14} bind:value={days} />
  </label>
</div>
<ul class="values">
  <li>{t.formatting.price({ amount, currency })}</li>
  <li>{t.formatting.distance({ km: 42.195 })}</li>
  <li>{t.formatting.speed({ kmh: 129.7 })}</li>
  <li>{t.formatting.share({ ratio: 0.2563 })}</li>
  <li>{t.formatting.views({ views: 1_284_000 })}</li>
  <li>{t.formatting.date({ when: now })}</li>
  <li>{t.formatting.time({ when: now })}</li>
  <li>{t.formatting.datetime({ when: now })}</li>
  <li>{t.formatting.relative({ days })}</li>
</ul>
