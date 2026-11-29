<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { catalogSources, fileSource } from '@playground/kit/sources.ts';
import { computed } from 'vue';

import { typesSource } from '../../code/sources.ts';
import { shell } from '../../parla/namespaces/shell.js';
import Scenario from '../../Scenario.vue';

import Demo from './Demo.vue';

const { locale } = useLocale();
const { t } = await useParla([shell]);
const sources = computed(() => [
  fileSource('Demo.vue', async () => import('./Demo.vue?raw')),
  fileSource('Choice.vue', async () => import('./Choice.vue?raw')),
  typesSource('select'),
  ...catalogSources('select', locale.value),
]);
</script>

<template>
  <Scenario :title="t.shell.pages.select.title()" :intro="t.shell.pages.select.intro()" :sources>
    <Demo />
  </Scenario>
</template>
