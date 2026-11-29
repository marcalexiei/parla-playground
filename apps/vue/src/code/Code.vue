<script setup lang="ts">
import { highlight } from '@playground/kit/highlight.ts';
import { computed } from 'vue';

import Tokens from './Tokens.vue';

const props = defineProps<{ source: string }>();
const lines = computed(() => highlight(props.source));
</script>

<template>
  <pre
    class="code"
    dir="ltr"
    translate="no"><code><span v-for="line in lines" :key="line.number"><Tokens v-if="line.error === undefined" :line /><template v-else><span class="error-line"><Tokens :line /></span>{{ '\n' }}<span class="error-message">{{ line.error }}</span></template>{{ '\n' }}</span></code></pre>
</template>
