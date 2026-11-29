<script setup lang="ts">
import { useParla } from '@parlajs/vue';
import { fileSource } from '@playground/kit/sources.ts';
import { computed } from 'vue';

import { shell } from '../../parla/namespaces/shell.js';
import Scenario from '../../Scenario.vue';

const { t } = await useParla([shell]);
const sources = computed(() => [
  fileSource('examples.ts', async () => import('./examples.ts?raw')),
  fileSource('checkout.d.ts', async () => import('../../parla/namespaces/checkout.d.ts?raw')),
]);
</script>

<template>
  <Scenario
    :title="t.shell.pages.typeErrors.title()"
    :intro="t.shell.pages.typeErrors.intro()"
    :sources />
</template>
