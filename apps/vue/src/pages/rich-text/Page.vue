<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { adapters } from '@playground/kit/adapters.ts';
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
  fileSource('parla.ts', async () => import('../../parla.ts?raw')),
  typesSource('richText'),
  ...catalogSources('rich-text', locale.value),
]);
</script>

<template>
  <Scenario
    :title="t.shell.pages.richText.title()"
    :intro="t.shell.pages.richText.intro({ framework: adapters.vue.name })"
    :sources>
    <Demo />
  </Scenario>
</template>
