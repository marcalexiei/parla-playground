<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { computed, ref } from 'vue';

import { pluralsIcu } from '../../parla/namespaces/pluralsIcu.js';
import { pluralsMf2 } from '../../parla/namespaces/pluralsMf2.js';

import Categories from './Categories.vue';

const { locale } = useLocale();
const count = ref(3);
const place = ref(2);
const cardinal = computed(() => new Intl.PluralRules(locale.value));
const ordinal = computed(() => new Intl.PluralRules(locale.value, { type: 'ordinal' }));
const { t } = await useParla([pluralsIcu, pluralsMf2]);
</script>

<template>
  <div class="controls" dir="ltr">
    <label>
      <code>count = {{ count }}</code>
      <input v-model.number="count" type="range" min="0" max="30" />
    </label>
    <label>
      <code>place = {{ place }}</code>
      <input v-model.number="place" type="range" min="1" max="30" />
    </label>
  </div>
  <table class="compare">
    <thead>
      <tr>
        <th></th>
        <th>ICU</th>
        <th>MF2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th><code>files</code> <Categories :rules="cardinal" :value="count" /></th>
        <td>{{ t.pluralsIcu.files({ count }) }}</td>
        <td>{{ t.pluralsMf2.files({ count }) }}</td>
      </tr>
      <tr>
        <th><code>place</code> <Categories :rules="ordinal" :value="place" /></th>
        <td>{{ t.pluralsIcu.place({ place }) }}</td>
        <td>{{ t.pluralsMf2.place({ place }) }}</td>
      </tr>
    </tbody>
  </table>
</template>
