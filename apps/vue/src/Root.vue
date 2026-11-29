<script setup lang="ts">
import { ParlaProvider } from '@parlajs/vue';

import App from './App.vue';
import { parla } from './parla.ts';
</script>

<template>
  <ParlaProvider :parla>
    <Suspense>
      <App />
      <template #fallback><p>…</p></template>
    </Suspense>
  </ParlaProvider>
</template>
