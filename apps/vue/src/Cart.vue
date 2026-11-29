<script setup lang="ts">
import type { Translations } from '@parlajs/vue';

import type { shop } from './parla/namespaces/shop.js';

defineProps<{ t: Translations<typeof shop>; count: number }>();
</script>

<template>
  <p id="items">{{ t.shop.items({ count }) }}</p>
</template>
