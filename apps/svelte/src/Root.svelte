<script lang="ts">
  import { setParla } from '@parlajs/svelte';

  import App from './App.svelte';
  import { parla } from './parla.ts';

  setParla(parla);
</script>

<svelte:boundary>
  <App />
  {#snippet pending()}<p>…</p>{/snippet}
</svelte:boundary>
