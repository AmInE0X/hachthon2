<template>
  <dialog 
    class="modal" 
    :class="{ 'modal-open': modelValue, 'modal-bottom sm:modal-middle': bottom }"
  >
    <div class="modal-box relative">
      <!-- Close Button -->
      <form v-if="showClose" method="dialog">
        <button 
          class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
          @click="$emit('update:modelValue', false)"
        >
          ✕
        </button>
      </form>

      <!-- Title -->
      <h3 v-if="title || $slots.title" class="font-bold text-lg mb-4">
        <slot name="title">{{ title }}</slot>
      </h3>
      
      <!-- Content -->
      <slot></slot>
      
      <!-- Actions -->
      <div v-if="$slots.actions" class="modal-action">
        <slot name="actions"></slot>
      </div>
    </div>
    
    <!-- Backdrop to close when clicking outside -->
    <form method="dialog" class="modal-backdrop" v-if="closeOnBackdrop">
      <button @click="$emit('update:modelValue', false)">close</button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
import { watch } from 'vue';

const props = withDefaults(defineProps<{
  modelValue: boolean;
  title?: string;
  showClose?: boolean;
  closeOnBackdrop?: boolean;
  bottom?: boolean;
}>(), {
  showClose: true,
  closeOnBackdrop: true,
  bottom: true
});

const emit = defineEmits(['update:modelValue', 'opened', 'closed']);

watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    emit('opened');
  } else {
    emit('closed');
  }
});
</script>
