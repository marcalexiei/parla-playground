<script setup lang="ts">
import { useParla } from '@parlajs/vue';

import { common } from '../parla/namespaces/common.js';

defineProps<{ total: number }>();
const page = defineModel<number>('page', { required: true });

const { t } = await useParla([common]);
</script>

<template>
  <nav class="pagination" :aria-label="t.common.pager.status({ page, total })">
    <button type="button" :disabled="page <= 1" @click="page -= 1">
      {{ t.common.pager.previous() }}
    </button>
    <span>{{ t.common.pager.status({ page, total }) }}</span>
    <button type="button" :disabled="page >= total" @click="page += 1">
      {{ t.common.pager.next() }}
    </button>
  </nav>
</template>
