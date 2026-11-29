<script setup lang="ts">
import { useParla } from '@parlajs/vue';

import { account } from '../../parla/namespaces/account.js';

const lastLogin = new Date(Date.now() - 26 * 60 * 60 * 1000);

// Nothing loaded `account` yet: `setup` waits until its chunk arrives.
const { t } = await useParla([account]);
</script>

<template>
  <section class="card">
    <h2>{{ t.account.title() }}</h2>
    <p>{{ t.account.greeting({ name: 'Ada' }) }}</p>
    <p>{{ t.account.notifications({ count: 2 }) }}</p>
    <p class="muted">{{ t.account.lastLogin({ when: lastLogin }) }}</p>
  </section>
</template>
