<script lang="ts">
  import { useParla } from '@parlajs/svelte';

  import { reviews } from './parla/namespaces/reviews.js';

  const messages = useParla([reviews]);
  const t = $derived(await messages.t);
  const when = new Date(2026, 10, 29);
</script>

<section id="reviews">
  <h2>{t.reviews.heading({ count: 12 })}</h2>
  <p>{t.reviews.note()}</p>
  <p>{t.reviews.date({ when })}</p>
</section>
