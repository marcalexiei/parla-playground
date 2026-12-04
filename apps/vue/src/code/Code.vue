<script setup lang="ts">
import { highlight } from '@showcase/kit/highlight.ts';
import { computed } from 'vue';

import Tokens from './Tokens.vue';

const props = defineProps<{ label: string; source: string }>();
const lines = computed(() => highlight(props.source, props.label));
</script>

<template>
  <pre
    class="code"
    dir="ltr"
    translate="no"><code><template v-for="line in lines" :key="line.number"><span :class="{ 'parla-line': line.parla }"><Tokens v-if="line.error === undefined" :line /><span v-else class="error-line"><Tokens :line /></span>{{ '\n' }}</span><template v-if="line.error !== undefined"><span class="error-message">{{ line.error }}</span>{{ '\n' }}</template></template></code></pre>
</template>
