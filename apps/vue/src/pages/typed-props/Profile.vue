<script setup lang="ts">
import type { Translations } from '@parlajs/vue';
import { ref } from 'vue';

import type { account } from '../../parla/namespaces/account.js';

defineProps<{ t: Translations<typeof account> }>();
const place = ref(3);
</script>

<template>
  <section class="card">
    <h2>{{ t.account.title() }}</h2>
    <p>{{ t.account.greeting({ name: 'Ada' }) }}</p>
    <p>
      <button type="button" class="link" @click="place = (place % 12) + 1">
        {{ t.account.rank({ place }) }}
      </button>
    </p>
    <p class="muted">{{ t.account.role({ role: 'member' }) }}</p>
  </section>
</template>
