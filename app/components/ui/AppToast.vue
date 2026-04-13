<template>
  <div class="toast toast-bottom toast-end z-100 p-4 sm:p-6">
    <TransitionGroup 
      enter-active-class="transform transition-all duration-300 ease-out w-full" 
      enter-from-class="translate-x-full opacity-0" 
      enter-to-class="translate-x-0 opacity-100" 
      leave-active-class="transform transition-all duration-200 ease-in w-full absolute" 
      leave-from-class="translate-x-0 opacity-100" 
      leave-to-class="translate-x-full opacity-0"
      move-class="transition-transform duration-300"
    >
      <div 
        v-for="toast in toasts" 
        :key="toast.id"
        class="cursor-pointer w-auto min-w-[280px] max-w-md bg-base-100 border border-base-200/50 shadow-2xl rounded-2xl p-4 mb-3 flex items-start gap-4 backdrop-blur-md bg-opacity-95 dark:border-base-300 text-left"
        @click="remove(toast.id)"
      >
        <!-- Icon -->
        <div class="shrink-0 mt-0.5" :class="getIconColorClass(toast.variant)">
          <svg v-if="toast.variant === 'success'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <svg v-else-if="toast.variant === 'error'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <svg v-else-if="toast.variant === 'warning'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
        </div>
        
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-base-content font-sans leading-tight">
            {{ toast.message }}
          </p>
        </div>
        
        <button class="shrink-0 text-base-content/40 hover:text-base-content transition-colors" @click.stop="remove(toast.id)">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useToast, type ToastVariant } from '../../composables/useToast';

const { toasts, remove } = useToast();

const getIconColorClass = (variant?: ToastVariant) => {
  switch(variant) {
    case 'success': return 'text-success drop-shadow-[0_0_8px_rgba(54,211,153,0.4)]';
    case 'error': return 'text-error drop-shadow-[0_0_8px_rgba(248,114,114,0.4)]';
    case 'warning': return 'text-warning drop-shadow-[0_0_8px_rgba(251,189,35,0.4)]';
    case 'info': return 'text-info';
    case 'primary': return 'text-primary';
    case 'secondary': return 'text-secondary';
    case 'accent': return 'text-accent';
    default: return 'text-base-content/60';
  }
};
</script>
