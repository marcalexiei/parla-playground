<script lang="ts">
  import { setParla } from '@parlajs/svelte';

  import App from './App.svelte';
  import { parla } from './parla.ts';

  setParla(parla);
</script>

<!-- `await` needs a boundary; all is loaded, so it shows nothing meanwhile. -->
<svelte:boundary>
  <App />
  {#snippet pending()}{/snippet}
</svelte:boundary>
