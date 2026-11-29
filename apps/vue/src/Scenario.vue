<script setup lang="ts">
import type { Source } from '@playground/kit/sources.ts';
import { Rich } from '@playground/ui/vue';
import type { VNodeChild } from 'vue';

import CodePanel from './code/CodePanel.vue';

/** One scenario page: what it shows, the live demo, and the code behind it. */
defineProps<{ title: string; intro: VNodeChild; sources: ReadonlyArray<Source> }>();
defineSlots<{ default?: () => unknown }>();
</script>

<template>
  <article class="scenario">
    <h1>{{ title }}</h1>
    <p class="intro"><Rich :value="intro" /></p>
    <div v-if="$slots.default" class="demo"><slot /></div>
    <CodePanel :sources />
  </article>
</template>
