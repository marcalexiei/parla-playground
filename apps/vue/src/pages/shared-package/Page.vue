<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import { computed } from 'vue';

import { shell } from '../../parla/namespaces/shell.js';
import Scenario from '../../Scenario.vue';

import Demo from './Demo.vue';

const { locale } = useLocale();
const { t } = await useParla([shell]);
const sources = computed(() => [
  fileSource('Demo.vue', async () => import('./Demo.vue?raw')),
  fileSource(
    'packages/ui/src/vue/Pagination.vue',
    async () => import('../../../../../packages/ui/src/vue/Pagination.vue?raw'),
  ),
  fileSource(
    'packages/ui/parla.config.ts',
    async () => import('../../../../../packages/ui/parla.config.ts?raw'),
  ),
  ...catalogSources('common', locale.value, 'ui'),
]);
</script>

<template>
  <Scenario
    :title="t.shell.pages.sharedPackage.title()"
    :intro="t.shell.pages.sharedPackage.intro()"
    :sources>
    <Demo />
  </Scenario>
</template>
