<script lang="ts">
  import Cart from './Cart.svelte';
  import Profile from './Profile.svelte';
</script>

<!-- The route loader in `routes.ts` loaded both namespaces, so neither child waits for a chunk. -->
<div class="grid">
  <Cart />
  <Profile />
</div>
