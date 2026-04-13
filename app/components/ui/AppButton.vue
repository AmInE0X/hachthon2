<template>
  <button 
    class="btn" 
    :class="[
      variantClass, 
      sizeClass, 
      { 'btn-outline': outline },
      { 'btn-block': block },
      { 'btn-circle': circle },
      { 'btn-square': square }
    ]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="loading loading-spinner"></span>
    <slot name="leading"></slot>
    <slot v-if="!circle && !square"></slot>
    <slot name="trailing"></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error' | 'ghost' | 'link' | 'neutral';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  outline?: boolean;
  block?: boolean;
  circle?: boolean;
  square?: boolean;
  loading?: boolean;
  disabled?: boolean;
}>(), {
  variant: 'primary',
  size: 'md',
  outline: false,
  block: false,
  circle: false,
  square: false,
  loading: false,
  disabled: false
});

defineEmits(['click']);

const variantClass = computed(() => {
  if (props.variant) return `btn-${props.variant}`;
  return '';
});

const sizeClass = computed(() => {
  switch (props.size) {
    case 'xs': return 'btn-xs';
    case 'sm': return 'btn-sm';
    case 'lg': return 'btn-lg';
    default: return '';
  }
});
</script>
