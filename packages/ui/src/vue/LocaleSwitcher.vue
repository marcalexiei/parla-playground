<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import type { Locale } from '@parlajs/vue';

import { ownName } from '../ownName.ts';
import { common } from '../parla/namespaces/common.js';

const { pending = null } = defineProps<{
  /** The locale being loaded, if any. */
  pending?: Locale | null;
}>();
const emit = defineEmits<{ select: [locale: Locale] }>();

const { locale, locales } = useLocale();
const { t } = await useParla([common]);
</script>

<template>
  <div class="picker locale-switcher">
    <button
      type="button"
      popovertarget="locales"
      :lang="locale"
      :aria-label="`${ownName(locale)}, ${t.common.locale.label()}`"
      :aria-busy="pending !== null"
      :class="{ pending: pending !== null }">
      {{ ownName(locale) }}
    </button>
    <ul id="locales" popover="auto">
      <li v-for="option in locales" :key="option">
        <button
          type="button"
          :lang="option"
          :aria-current="option === locale ? 'true' : undefined"
          :aria-busy="option === pending ? 'true' : undefined"
          popovertarget="locales"
          popovertargetaction="hide"
          @click="emit('select', option)">
          {{ ownName(option) }}
        </button>
      </li>
    </ul>
  </div>
</template>
