<script setup lang="ts" generic="Option extends string">
defineProps<{ name: string; options: ReadonlyArray<Option> }>();
const value = defineModel<Option>({ required: true });
</script>

<template>
  <div class="choice" role="radiogroup" :aria-label="name" dir="ltr">
    <code>{{ name }}</code>
    <button
      v-for="option in options"
      :key="option"
      type="button"
      role="radio"
      :aria-checked="option === value"
      @click="value = option">
      {{ option }}
    </button>
  </div>
</template>
