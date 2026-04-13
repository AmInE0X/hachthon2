<template>
  <div 
    class="badge" 
    :class="[
      variantClass, 
      sizeClass, 
      { 'badge-outline': outline },
      { 'badge-ghost': ghost }
    ]"
  >
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'neutral';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  outline?: boolean;
  ghost?: boolean;
}>(), {
  size: 'md',
  outline: false,
  ghost: false
});

const variantClass = computed(() => {
  if (props.variant) return `badge-${props.variant}`;
  return '';
});

const sizeClass = computed(() => {
  switch (props.size) {
    case 'xs': return 'badge-xs';
    case 'sm': return 'badge-sm';
    case 'lg': return 'badge-lg';
    default: return '';
  }
});
</script>
