<script setup lang="ts">
import { useParla } from '@parlajs/vue';

import { account } from '../../parla/namespaces/account.js';
import { checkout } from '../../parla/namespaces/checkout.js';

import Cart from './Cart.vue';
import Profile from './Profile.vue';

// `t` holds both namespaces; each child asks for only one.
const { t } = await useParla([checkout, account]);
</script>

<template>
  <div class="grid">
    <Cart :t />
    <Profile :t />
  </div>
</template>
