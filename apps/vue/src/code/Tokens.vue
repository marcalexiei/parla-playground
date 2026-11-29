<script setup lang="ts">
import type { Line } from '@playground/kit/highlight.ts';

defineProps<{ line: Line }>();
</script>

<template>
  <template v-for="{ start, kind, text } in line.tokens" :key="start">
    <span v-if="kind" :class="`tok-${kind}`">{{ text }}</span>
    <template v-else>{{ text }}</template>
  </template>
</template>
