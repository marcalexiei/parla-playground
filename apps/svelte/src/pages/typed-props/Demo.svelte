<script lang="ts">
  import { useParla } from '@parlajs/svelte';

  import { account } from '../../parla/namespaces/account.js';
  import { checkout } from '../../parla/namespaces/checkout.js';

  import Cart from './Cart.svelte';
  import Profile from './Profile.svelte';

  // `t` holds both namespaces; each child asks for only one.
  const messages = useParla([checkout, account]);
  const t = $derived(await messages.t);
</script>

<div class="grid">
  <Cart {t} />
  <Profile {t} />
</div>
