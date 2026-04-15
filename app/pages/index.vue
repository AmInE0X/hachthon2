<template>
  <div class="space-y-12 pb-20">
    <!-- Imperial Hero Section -->
    <section class="relative pt-10 pb-16 overflow-hidden rounded-[3rem] bg-[#0F172A] text-white">
        <!-- Decoration -->
        <div class="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent"></div>
        <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>
        
        <div class="relative z-10 px-8 lg:px-16 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12">
            <div class="max-w-2xl">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[0.6rem] font-black uppercase tracking-[0.2em] mb-6">
                    <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                    Neural Grid v2.4 Active
                </div>
                <h1 class="text-5xl lg:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
                    CHRONO<span class="text-indigo-500">GRID</span>
                </h1>
                <p class="text-lg lg:text-xl text-slate-400 font-medium leading-relaxed mb-10 max-w-lg">
                    High-precision academic scheduling powered by advanced heuristics and real-time collision auditing. Launch the grid to optimize your campus.
                </p>
                <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                    <button @click="navigateTo('/admin')" class="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-500/20 transition-all active:scale-95 uppercase tracking-widest text-xs">
                        Launch Command Center
                    </button>
                    <button @click="navigateTo('/ai-assistant')" class="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-black rounded-2xl border border-slate-700 transition-all uppercase tracking-widest text-xs">
                        Open AI Assistant
                    </button>
                </div>
            </div>

            <div class="hidden xl:block relative">
                <div class="w-96 h-96 border border-slate-800 rounded-[3rem] rotate-12 flex items-center justify-center p-8 bg-slate-900 shadow-2xl">
                    <div class="w-full h-full border border-indigo-500/20 rounded-[2rem] flex flex-col items-center justify-center text-indigo-500/30 gap-4">
                         <svg xmlns="http://www.w3.org/2000/svg" class="w-20 h-20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                         <span class="text-[0.6rem] font-black uppercase tracking-[0.5em]">Neural Core</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Snapshot Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div 
            v-for="card in snapshots" 
            :key="card.title" 
            class="group bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-pointer"
            @click="navigateTo(card.path)"
        >
            <div :class="card.color" class="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform">
                <div v-html="card.icon" class="w-7 h-7"></div>
            </div>
            <h3 class="text-xl font-black text-slate-800 tracking-tight mb-2">{{ card.title }}</h3>
            <p class="text-slate-400 text-sm font-medium leading-relaxed">{{ card.desc }}</p>
            
            <div class="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                <span class="text-[0.6rem] font-black text-slate-300 uppercase tracking-widest italic">{{ card.status }}</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-slate-300 group-hover:text-indigo-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
        </div>
    </div>

    <!-- System Protocol Banner -->
    <div class="bg-indigo-600 rounded-[2.5rem] p-4 flex items-center justify-center gap-8 overflow-hidden relative">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
        <div v-for="i in 4" :key="i" class="flex items-center gap-8 shrink-0 animate-marquee">
             <span class="text-[0.65rem] font-black text-white/40 uppercase tracking-[0.4em]">Heuristic Optimization Active</span>
             <span class="w-1 h-1 rounded-full bg-white/20"></span>
             <span class="text-[0.65rem] font-black text-white/40 uppercase tracking-[0.4em]">Collision Guard Online</span>
             <span class="w-1 h-1 rounded-full bg-white/20"></span>
             <span class="text-[0.65rem] font-black text-white/40 uppercase tracking-[0.4em]">Neural Reasoning v2.4</span>
             <span class="w-1 h-1 rounded-full bg-white/20"></span>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { definePageMeta, navigateTo, useHead } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

useHead({
  title: 'ChronoGrid | Neural Command'
})

const snapshots = [
    {
        title: 'Infrastructure',
        desc: 'Manage university buildings and laboratory rooms with capacity-constrained logic.',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
        color: 'bg-indigo-50 text-indigo-600',
        path: '/admin/buildings',
        status: 'Infra-Matrix Sync'
    },
    {
        title: 'Faculty Matrix',
        desc: 'Track professor workloads and academic constraints across all departments.',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        color: 'bg-emerald-50 text-emerald-600',
        path: '/admin/teachers',
        status: 'Load Intelligence'
    },
    {
        title: 'Neural Auditor',
        desc: 'Real-time collision detection and AI-assisted schedule optimization.',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
        color: 'bg-red-50 text-red-600',
        path: '/conflicts',
        status: 'Neural Resolve'
    }
]
</script>

<style scoped>
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
}
.animate-marquee {
  animation: marquee 30s linear infinite;
}
</style>
