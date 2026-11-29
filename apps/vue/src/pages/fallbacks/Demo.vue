<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { sourceOf } from '@playground/kit/catalogs.ts';
import { localeName } from '@playground/kit/locale.ts';
import { computed } from 'vue';

import { catalog } from '../../parla/catalog.js';
import { fallbacks } from '../../parla/namespaces/fallbacks.js';

const { locale } = useLocale();
const { t } = await useParla([fallbacks]);
const rows = computed(() => {
  const chain = [locale.value, ...(catalog.fallbacks?.[locale.value] ?? [])];
  const texts = t.value.fallbacks;
  return [
    { key: 'welcome', text: texts.welcome() },
    { key: 'cart', text: texts.cart() },
    { key: 'shipping', text: texts.shipping() },
    { key: 'returns', text: texts.returns() },
    { key: 'support', text: texts.support() },
  ].map((row) => ({ ...row, source: sourceOf(row.key, chain) }));
});
</script>

<template>
  <ul class="values">
    <li v-for="{ key, text, source } in rows" :key class="fallback-row">
      <code dir="ltr">{{ key }}</code>
      <span>{{ text }}</span>
      <span v-if="source === locale" class="badge">{{ t.fallbacks.legend.own() }}</span>
      <span v-else class="badge warn">
        {{ t.fallbacks.legend.fallback({ locale: localeName(source, locale) }) }}
      </span>
    </li>
  </ul>
</template>
