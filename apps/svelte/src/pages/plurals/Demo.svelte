<script lang="ts">
  import { useLocale, useParla } from '@parlajs/svelte';

  import { pluralsIcu } from '../../parla/namespaces/pluralsIcu.js';
  import { pluralsMf2 } from '../../parla/namespaces/pluralsMf2.js';

  const messages = useParla([pluralsIcu, pluralsMf2]);
  const t = $derived(await messages.t);
  const locales = useLocale();
  let count = $state(3);
  let place = $state(2);
  const cardinal = $derived(new Intl.PluralRules(locales.locale));
  const ordinal = $derived(new Intl.PluralRules(locales.locale, { type: 'ordinal' }));
</script>

<!-- The locale's categories, with the one `value` falls in marked. -->
{#snippet categories(rules: Intl.PluralRules, value: number)}
  <span class="categories" dir="ltr">
    {#each rules.resolvedOptions().pluralCategories as category (category)}
      <span class={['category', { active: category === rules.select(value) }]}>{category}</span>
    {/each}
  </span>
{/snippet}

<div class="controls" dir="ltr">
  <label>
    <code>count = {count}</code>
    <input type="range" min={0} max={30} bind:value={count} />
  </label>
  <label>
    <code>place = {place}</code>
    <input type="range" min={1} max={30} bind:value={place} />
  </label>
</div>
<table class="compare">
  <thead>
    <tr>
      <th></th>
      <th>ICU</th>
      <th>MF2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th><code>files</code> {@render categories(cardinal, count)}</th>
      <td>{t.pluralsIcu.files({ count })}</td>
      <td>{t.pluralsMf2.files({ count })}</td>
    </tr>
    <tr>
      <th><code>place</code> {@render categories(ordinal, place)}</th>
      <td>{t.pluralsIcu.place({ place })}</td>
      <td>{t.pluralsMf2.place({ place })}</td>
    </tr>
  </tbody>
</table>
