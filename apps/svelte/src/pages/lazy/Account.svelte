<script lang="ts">
  import { useParla } from '@parlajs/svelte';

  import { account } from '../../parla/namespaces/account.js';

  const lastLogin = new Date(Date.now() - 26 * 60 * 60 * 1000);

  // Nothing loaded `account` yet: the first `await` waits until its chunk arrives.
  const messages = useParla([account]);
  const t = $derived(await messages.t);
</script>

<section class="card">
  <h2>{t.account.title()}</h2>
  <p>{t.account.greeting({ name: 'Ada' })}</p>
  <p>{t.account.notifications({ count: 2 })}</p>
  <p class="muted">{t.account.lastLogin({ when: lastLogin })}</p>
</section>
