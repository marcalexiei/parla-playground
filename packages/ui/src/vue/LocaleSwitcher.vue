<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import type { Locale } from '@parlajs/vue';

import { ownName } from '../ownName.ts';
import { common } from '../parla/namespaces/common.js';

defineProps<{
  /** The locale being loaded, if any. */
  pending?: Locale | null;
}>();
const emit = defineEmits<{ select: [locale: Locale] }>();

const { locale, locales } = useLocale();
const { t } = await useParla([common]);
</script>

<template>
  <div class="locale-switcher" role="group" :aria-label="t.common.locale.label()">
    <button
      v-for="option in locales"
      :key="option"
      type="button"
      :lang="option"
      :aria-pressed="option === locale"
      :aria-busy="option === pending"
      :class="{ pending: option === pending }"
      @click="emit('select', option)">
      {{ ownName(option) }}
    </button>
  </div>
</template>
