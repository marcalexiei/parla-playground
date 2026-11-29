<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { computed, onMounted, onUnmounted, ref, shallowRef } from 'vue';

import { formatting } from '../../parla/namespaces/formatting.js';

const CURRENCIES = ['EUR', 'USD', 'JPY', 'GBP'];

const { locale } = useLocale();
const amount = ref(1234.5);
const currency = ref('EUR');
const days = ref(1);
const now = shallowRef(new Date());
const currencies = computed(() => new Intl.DisplayNames([locale.value], { type: 'currency' }));

let timer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  timer = setInterval(() => {
    now.value = new Date();
  }, 1000);
});
onUnmounted(() => {
  clearInterval(timer);
});

const { t } = await useParla([formatting]);
</script>

<template>
  <div class="controls">
    <label>
      {{ t.formatting.input.amount() }}
      <input
        type="number"
        step="0.01"
        :value="amount"
        @input="amount = Number(($event.target as HTMLInputElement).value)" />
    </label>
    <label>
      {{ t.formatting.input.currency() }}
      <select v-model="currency">
        <option v-for="code in CURRENCIES" :key="code" :value="code">
          {{ currencies.of(code) }}
        </option>
      </select>
    </label>
    <label>
      {{ t.formatting.input.days() }} <code dir="ltr">{{ days }}</code>
      <input v-model.number="days" type="range" min="-7" max="14" />
    </label>
  </div>
  <ul class="values">
    <li>{{ t.formatting.price({ amount, currency }) }}</li>
    <li>{{ t.formatting.distance({ km: 42.195 }) }}</li>
    <li>{{ t.formatting.speed({ kmh: 129.7 }) }}</li>
    <li>{{ t.formatting.share({ ratio: 0.2563 }) }}</li>
    <li>{{ t.formatting.views({ views: 1_284_000 }) }}</li>
    <li>{{ t.formatting.date({ when: now }) }}</li>
    <li>{{ t.formatting.time({ when: now }) }}</li>
    <li>{{ t.formatting.datetime({ when: now }) }}</li>
    <li>{{ t.formatting.relative({ days }) }}</li>
  </ul>
</template>
