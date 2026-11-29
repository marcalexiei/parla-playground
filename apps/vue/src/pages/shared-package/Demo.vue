<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { common } from '@playground/ui/namespaces/common.js';
import { Pagination } from '@playground/ui/vue';
import { ref } from 'vue';

const TOTAL = 12;

const page = ref(1);
// The package's own namespace object, used here as the app's own.
const { t } = await useParla([common]);
</script>

<template>
  <Pagination v-model:page="page" :total="TOTAL" />
  <p class="output">{{ t.common.pager.status({ page, total: TOTAL }) }}</p>
</template>
