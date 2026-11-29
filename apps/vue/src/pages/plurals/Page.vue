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
  fileSource('Categories.vue', async () => import('./Categories.vue?raw')),
  ...catalogSources('plurals-icu', locale.value),
  ...catalogSources('plurals-mf2', locale.value),
]);
</script>

<template>
  <Scenario :title="t.shell.pages.plurals.title()" :intro="t.shell.pages.plurals.intro()" :sources>
    <Demo />
  </Scenario>
</template>
