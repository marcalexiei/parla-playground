<script lang="ts">
  import { useParla } from '@parlajs/svelte';
  import { Rich } from '@playground/ui/svelte';

  import Loading from '../../lab/Loading.svelte';
  import { lazy } from '../../parla/namespaces/lazy.js';

  import Account from './Account.svelte';

  // `lazy` was loaded by the route loader in `routes.ts`, so this never waits for a chunk.
  const messages = useParla([lazy]);
  const t = $derived(await messages.t);
  let open = $state(false);
</script>

<p><Rich value={t.lazy.loaded()} /></p>
<button type="button" aria-expanded={open} onclick={() => (open = !open)}>
  {open ? t.lazy.hide() : t.lazy.show()}
</button>
{#if open}
  <svelte:boundary>
    <Account />
    {#snippet pending()}<Loading>{t.lazy.suspending()}</Loading>{/snippet}
  </svelte:boundary>
{/if}
<p class="muted">{t.lazy.cached()}</p>
