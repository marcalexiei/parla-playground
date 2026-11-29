<script lang="ts">
  import type { Translations } from '@parlajs/svelte';

  import type { account } from '../../parla/namespaces/account.js';

  const { t }: { t: Translations<typeof account> } = $props();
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
