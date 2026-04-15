<template>
  <div class="min-h-screen w-full flex font-sans overflow-hidden bg-white dark:bg-slate-900">
    <UiAppToast />
 

  
    <!-- Right: Auth Content (Form Side) -->
    <div class="flex-1 flex flex-col items-center justify-center p-8 bg-[#f8fafc] dark:bg-slate-950 dark:bg-slate-950 lg:bg-white dark:bg-slate-900 relative">
        <div class="absolute top-8 right-8">
            <UiAppButton variant="ghost" class="btn-circle text-slate-400 hover:text-indigo-600 transition-colors" @click="toggleTheme">
                <svg v-if="theme === 'light'" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
            </UiAppButton>
        </div>

        <div class="w-1/3">
            <slot />  
        </div>
    </div>
  </div>  
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const theme = ref('dark');

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  if (import.meta.client) {
    document.documentElement.setAttribute('data-theme', theme.value);
  }
};

onMounted(() => {
  if (import.meta.client) {
    document.documentElement.setAttribute('data-theme', theme.value);
  }
});
</script>
