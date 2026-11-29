<script setup lang="ts">
import { ParlaProvider } from '@parlajs/vue';

import App from './App.vue';
import { parla } from './parla.ts';
</script>

<template>
  <ParlaProvider :parla>
    <!-- An async `setup` needs it; all is loaded, so it shows nothing meanwhile. -->
    <Suspense><App /></Suspense>
  </ParlaProvider>
</template>
