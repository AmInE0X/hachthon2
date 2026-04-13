<template>
  <span 
    class="loading" 
    :class="[
      typeClass,
      sizeClass,
      variantClass
    ]"
  ></span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  type?: 'spinner' | 'dots' | 'ring' | 'ball' | 'bars' | 'infinity';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral';
}>(), {
  type: 'spinner',
  size: 'md'
});

const typeClass = computed(() => `loading-${props.type}`);

const sizeClass = computed(() => {
  switch (props.size) {
    case 'xs': return 'loading-xs';
    case 'sm': return 'loading-sm';
    case 'lg': return 'loading-lg';
    default: return 'loading-md';
  }
});

const variantClass = computed(() => {
  if (props.variant) return `text-${props.variant}`;
  return '';
});
</script>
