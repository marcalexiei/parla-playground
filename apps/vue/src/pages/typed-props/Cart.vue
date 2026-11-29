<script setup lang="ts">
import type { Translations } from '@parlajs/vue';
import { Rich } from '@playground/ui/vue';
import { h, ref } from 'vue';
import type { VNodeChild } from 'vue';

import type { checkout } from '../../parla/namespaces/checkout.js';

const PRICE = 19.9;
const delivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
const link = (children: VNodeChild): VNodeChild => h('a', { href: '#/typed-props' }, [children]);

defineProps<{ t: Translations<typeof checkout> }>();
const count = ref(2);
</script>

<template>
  <section class="card">
    <h2>{{ t.checkout.title() }}</h2>
    <p class="output">{{ t.checkout.items({ count }) }}</p>
    <div class="row">
      <button
        type="button"
        :aria-label="t.checkout.remove()"
        @click="count = Math.max(0, count - 1)">
        −
      </button>
      <button type="button" :aria-label="t.checkout.add()" @click="count += 1">+</button>
    </div>
    <p>{{ t.checkout.total({ amount: count * PRICE }) }}</p>
    <p>{{ t.checkout.delivery({ date: delivery }) }}</p>
    <p class="muted"><Rich :value="t.checkout.terms({ link })" /></p>
    <button type="button" class="primary" :disabled="count === 0">{{ t.checkout.pay() }}</button>
  </section>
</template>
