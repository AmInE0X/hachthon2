<template>
  <div class="form-control w-full space-y-1">
    <label v-if="label" class="label pb-0">
      <span class="label-text font-medium">{{ label }}</span>
      <span v-if="required" class="text-error ml-1">*</span>
      <span v-if="$slots['label-alt']" class="label-text-alt">
        <slot name="label-alt" />
      </span>
    </label>
    
    <div class="relative flex items-center">
      <div v-if="$slots.leading" class="absolute left-3">
        <slot name="leading" />
      </div>
      
      <input 
        v-model="model"
        :type="type" 
        :placeholder="placeholder" 
        class="input input-bordered w-full transition-colors"
        :class="[
          sizeClass,
          stateClass,
          { 'pl-10': $slots.leading },
          { 'pr-10': $slots.trailing }
        ]"
        :disabled="disabled"
        :readonly="readonly"
        @blur="$emit('blur', $event)"
        @focus="$emit('focus', $event)"
      />
      
      <div v-if="$slots.trailing" class="absolute right-3">
        <slot name="trailing" />
      </div>
    </div>
    
    <label v-if="hint || error" class="label pt-1 pb-0">
      <span class="label-text-alt" :class="{ 'text-error': error }">
        {{ error || hint }}
      </span>
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const model = defineModel<string | number>();

const props = withDefaults(defineProps<{
  type?: string;
  label?: string;
  placeholder?: string;
  hint?: string;
  error?: string | boolean;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  state?: 'success' | 'warning' | 'error' | 'info';
}>(), {
  type: 'text',
  size: 'md',
  required: false,
  disabled: false,
  readonly: false
});

defineEmits(['blur', 'focus']);

const sizeClass = computed(() => {
  switch (props.size) {
    case 'xs': return 'input-xs';
    case 'sm': return 'input-sm';
    case 'lg': return 'input-lg';
    default: return '';
  }
});

const stateClass = computed(() => {
  if (props.error) return 'input-error';
  if (props.state) return `input-${props.state}`;
  return '';
});
</script>
