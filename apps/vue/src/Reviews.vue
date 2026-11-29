<script setup lang="ts">
import { useParla } from '@parlajs/vue';

import { reviews } from './parla/namespaces/reviews.js';

const { t } = await useParla([reviews]);
const when = new Date(2026, 10, 29);
</script>

<template>
  <section id="reviews">
    <h2>{{ t.reviews.heading({ count: 12 }) }}</h2>
    <p>{{ t.reviews.note() }}</p>
    <p>{{ t.reviews.date({ when }) }}</p>
  </section>
</template>
