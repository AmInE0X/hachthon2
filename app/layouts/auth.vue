<template>
  <div class="min-h-screen w-full flex font-sans overflow-hidden bg-white">
    <UiAppToast />

    <!-- Left: Branding & Visuals (Neural Side) -->
    <div class="hidden lg:flex w-1/2 bg-[#0F172A] relative overflow-hidden flex-col justify-between p-16">
        <!-- Background Decoration -->
        <div class="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent"></div>
        <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]"></div>
        
        <div class="relative z-10">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xl shadow-indigo-500/20 font-black">
                    CG
                </div>
                <span class="text-xl font-black text-white tracking-[0.2em] uppercase">ChronoGrid</span>
            </div>
        </div>

        <div class="relative z-10 max-w-md">
            <h2 class="text-5xl font-black text-white leading-tight mb-6">
                Optimizing the <br/> <span class="text-indigo-500">Academic Grid.</span>
            </h2>
            <p class="text-slate-400 font-medium text-lg leading-relaxed mb-8">
                Welcome to the Neural Command Center. Experience high-precision university scheduling powered by advanced heuristics and real-time collision auditing.
            </p>
            
            <div class="flex gap-4">
                <div class="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-full text-[0.65rem] font-black text-slate-300 uppercase tracking-widest">
                    v2.4 Active
                </div>
                <div class="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-full text-[0.65rem] font-black text-slate-300 uppercase tracking-widest">
                    Enterprise Ready
                </div>
            </div>
        </div>

        <div class="relative z-10">
             <span class="text-[0.6rem] font-black text-slate-500 uppercase tracking-[0.4em]">Integrated with Supabase Realtime</span>
        </div>
    </div>

    <!-- Right: Auth Content (Form Side) -->
    <div class="flex-1 flex flex-col items-center justify-center p-8 bg-[#F8FAFC] lg:bg-white relative">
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

        <div class="w-full max-w-sm">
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
