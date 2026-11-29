<script setup lang="ts">
import { useLocale, useParla } from '@parlajs/vue';
import { h, ref, watchEffect } from 'vue';
import type { VNodeChild } from 'vue';

import Cart from './Cart.vue';
import { shop } from './parla/namespaces/shop.js';
import Reviews from './Reviews.vue';

const { locale, locales, setLocale } = useLocale();
const { t } = await useParla([shop]);
const count = ref(1);
const open = ref(false);
const welcome = (): VNodeChild => t.value.shop.welcome({ name: 'Ada' });
const terms = (): VNodeChild =>
  t.value.shop.terms({ terms: (children) => h('a', { href: '#terms' }, [children]) });

watchEffect(() => {
  document.documentElement.lang = locale.value;
  document.documentElement.dir = locale.value === 'ar' ? 'rtl' : 'ltr';
});
</script>

<template>
  <nav>
    <button
      v-for="each in locales"
      :key="each"
      :disabled="each === locale"
      @click="setLocale(each)">
      {{ each }}
    </button>
  </nav>
  <h1>{{ t.shop.title({ framework: 'Vue' }) }}</h1>
  <p id="welcome"><component :is="welcome" /></p>
  <Cart :t :count />
  <div class="actions">
    <button id="add" @click="count += 1">{{ t.shop.add() }}</button>
    <button id="remove" @click="count = Math.max(0, count - 1)">{{ t.shop.remove() }}</button>
    <button id="toggle" @click="open = !open">{{ t.shop.reviews({ open: String(open) }) }}</button>
  </div>
  <p id="terms"><component :is="terms" /></p>
  <Suspense v-if="open">
    <Reviews />
    <template #fallback><p id="loading">…</p></template>
  </Suspense>
</template>
