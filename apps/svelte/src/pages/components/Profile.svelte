<script lang="ts">
  import { useParla } from '@parlajs/svelte';

  import { account } from '../../parla/namespaces/account.js';

  const messages = useParla([account]);
  const t = $derived(await messages.t);
  let place = $state(3);
</script>

<section class="card">
  <h2>{t.account.title()}</h2>
  <p>{t.account.greeting({ name: 'Ada' })}</p>
  <p>
    <button type="button" class="link" onclick={() => (place = (place % 12) + 1)}>
      {t.account.rank({ place })}
    </button>
  </p>
  <p class="muted">{t.account.role({ role: 'member' })}</p>
</section>
