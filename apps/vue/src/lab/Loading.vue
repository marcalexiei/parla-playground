<script setup lang="ts">
import { countFallback } from '@playground/kit/lab.ts';
import { onMounted } from 'vue';

/** A `<Suspense>` fallback that counts itself when it shows during a locale switch. */
onMounted(countFallback);
</script>

<template>
  <div class="loading" role="status">
    <span class="spinner" aria-hidden="true"></span>
    <slot />
  </div>
</template>
