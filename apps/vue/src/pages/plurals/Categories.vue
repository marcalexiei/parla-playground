<script setup lang="ts">
/** The locale's categories, with the one `value` falls in marked. */
defineProps<{ rules: Intl.PluralRules; value: number }>();
</script>

<template>
  <span class="categories" dir="ltr">
    <span
      v-for="category in rules.resolvedOptions().pluralCategories"
      :key="category"
      :class="['category', { active: category === rules.select(value) }]">
      {{ category }}
    </span>
  </span>
</template>
