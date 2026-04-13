<template>
  <div class="navbar bg-base-100/90 backdrop-blur-md sticky top-0 z-50 border-b border-base-200">
    <div class="navbar-start">
      <slot name="start">
        <a class="btn btn-ghost text-xl font-bold">{{ title }}</a>
      </slot>
    </div>
    
    <div class="navbar-center hidden lg:flex">
      <slot name="center">
        <!-- Default center layout for desktop navigation -->
      </slot>
    </div>
    
    <div class="navbar-end">
      <slot name="end">
        <!-- Actions, Profile, Darkmode Toggle -->
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  title?: string;
}>(), {
  title: '🚀 Hackathon App'
});
</script>
