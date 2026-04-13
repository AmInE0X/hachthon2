<template>
  <div 
    class="card bg-base-100 shadow-xl"
    :class="[
      { 'card-compact': compact },
      { 'card-side': side },
      { 'image-full': imageFull },
      { 'card-bordered border-base-200': bordered }
    ]"
  >
    <figure v-if="$slots.figure || image">
      <slot name="figure">
        <img v-if="image" :src="image" :alt="imageAlt" />
      </slot>
    </figure>
    
    <div class="card-body">
      <h2 v-if="title || $slots.title" class="card-title">
        <slot name="title">{{ title }}</slot>
      </h2>
      
      <slot></slot>
      
      <div v-if="$slots.actions" class="card-actions mt-4 justify-end">
        <slot name="actions"></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  title?: string;
  image?: string;
  imageAlt?: string;
  compact?: boolean;
  side?: boolean;
  imageFull?: boolean;
  bordered?: boolean;
}>(), {
  compact: false,
  side: false,
  imageFull: false,
  bordered: false,
  imageAlt: 'Card Image'
});
</script>
