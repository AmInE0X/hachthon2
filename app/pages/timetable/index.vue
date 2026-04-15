<template>
  <div class="flex flex-col h-full bg-[#f8fafc] dark:bg-slate-950 p-6 lg:p-8 overflow-y-auto min-h-screen">
    <!-- Header Row -->
    <div class="flex justify-between items-center mb-8">
      <div class="flex items-center gap-2 text-sm font-bold">
        <span class="text-slate-400 cursor-pointer hover:text-indigo-600" @click="$router.push('/')">Engine</span>
        <span class="text-slate-300">/</span>
        <span class="text-indigo-600">Scheduler</span>
      </div>
      <div class="flex items-center gap-3">
        <div class="px-3 py-1 bg-indigo-100 text-indigo-700 text-[0.65rem] font-black uppercase tracking-widest rounded-full border border-indigo-200">
          Neural v2.4 Active
        </div>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row gap-8 flex-1">
      <!-- Left Column: Controls & Configuration -->
      <div class="flex-1 space-y-6">
        <div>
          <h1 class="text-4xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight leading-tight">
            Advanced Scheduling <br/> <span class="text-indigo-600">Engine</span>
          </h1>
          <p class="text-slate-500 dark:text-slate-400 dark:text-slate-400 font-medium mt-2 w-2/3">
            Configure the heuristics and neural optimization passes to generate a conflict-free university schedule.
          </p>
        </div>

        <!-- Identity Card -->
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-[#f1f5f9] relative overflow-hidden group">
          <div class="absolute -right-10 -top-10 w-32 h-32 bg-indigo-50 dark:bg-slate-800 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
          
          <div class="relative z-10">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Schedule Identity</span>
            <div class="mt-4 flex flex-col gap-2">
              <input 
                v-model="form.name" 
                type="text" 
                placeholder="Schedule Name..."
                class="w-full bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-slate-800 dark:text-white dark:text-white font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-100 transition-all text-lg"
              />
            </div>
          </div>
        </div>

        <!-- Optimization Engine -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-[#f1f5f9] transition-all hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 cursor-pointer" @click="form.useLocalSearch = !form.useLocalSearch">
            <div class="flex justify-between items-start mb-4">
              <div class="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
              </div>
              <input type="checkbox" v-model="form.useLocalSearch" class="checkbox checkbox-primary rounded-lg border-2" @click.stop />
            </div>
            <h3 class="font-bold text-slate-800 dark:text-white dark:text-white">Local Search Pass</h3>
            <p class="text-xs text-slate-400 font-medium mt-1">Performs hundreds of swap iterations to refine soft constraints.</p>
          </div>

          <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-[#f1f5f9] transition-all hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 cursor-pointer" @click="form.useAI = !form.useAI">
            <div class="flex justify-between items-start mb-4">
              <div class="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"/><path d="m9 12 2 2 4-4"/></svg>
              </div>
              <input type="checkbox" v-model="form.useAI" class="checkbox checkbox-secondary rounded-lg border-2" @click.stop />
            </div>
            <h3 class="font-bold text-slate-800 dark:text-white dark:text-white">Neural Resolver</h3>
            <p class="text-xs text-slate-400 font-medium mt-1">Delegates complex conflicts to the Gemini LLM for analysis.</p>
          </div>
        </div>

        <!-- Metrics Display -->
        <div class="bg-slate-800 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl shadow-slate-200">
          <div class="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-indigo-500/20 to-transparent"></div>
          
          <div class="relative z-10 flex flex-col md:flex-row gap-8 justify-between">
            <div class="space-y-1">
              <span class="text-[0.6rem] font-bold text-indigo-300 uppercase tracking-[0.2em]">Estimated Complexity</span>
              <div class="text-3xl font-black">Medium <span class="text-indigo-400 text-sm font-bold ml-1">#L3+</span></div>
            </div>
            <div class="space-y-1">
              <span class="text-[0.6rem] font-bold text-indigo-300 uppercase tracking-[0.2em]">Data Nodes</span>
              <div class="text-3xl font-black mt-6">1.4k <span class="text-indigo-400 text-sm font-bold ml-1">+12%</span></div>
            </div>
            <div class="space-y-1">
              <span class="text-[0.6rem] font-bold text-indigo-300 uppercase tracking-[0.2em]">Logic Passes</span>
              <div class="text-3xl font-black">240 <span class="text-indigo-400 text-sm font-bold ml-1">v.2</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Monitoring Console -->
      <div class="lg:w-[400px] xl:w-[500px] flex flex-col gap-4">
        <div class="bg-white dark:bg-slate-900 rounded-3xl p-4 shadow-sm border border-[#f1f5f9] flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-3 h-3 rounded-full bg-emerald-50 dark:bg-slate-8000 animate-pulse"></div>
            <span class="text-xs font-bold text-slate-800 dark:text-white dark:text-white tracking-tight">Neural Compute Status: Standby</span>
          </div>
          <span class="text-[0.6rem] font-black text-slate-300 uppercase tracking-widest">LOGS_ENABLED</span>
        </div>

        <div class="flex-1 bg-slate-900 rounded-[2.5rem] p-8 relative overflow-hidden flex flex-col shadow-2xl shadow-indigo-100 min-h-[400px]">
          <!-- Scanning Line Animation -->
          <div v-if="scheduler.loading.value" class="absolute top-0 inset-x-0 h-px bg-indigo-50 dark:bg-slate-8000/50 shadow-[0_0_15px_indigo] scan-animation z-20"></div>
          
          <div class="flex justify-between items-center mb-6">
            <div class="flex gap-1.5">
              <div class="w-3 h-3 rounded-full bg-red-400/20 border border-red-400/40"></div>
              <div class="w-3 h-3 rounded-full bg-amber-400/20 border border-amber-400/40"></div>
              <div class="w-3 h-3 rounded-full bg-emerald-400/20 border border-emerald-400/40"></div>
            </div>
            <span class="text-[0.6rem] font-mono text-slate-500 dark:text-slate-400 dark:text-slate-400 tracking-tighter">NODE_TERMINAL_V1</span>
          </div>

          <div class="flex-1 overflow-y-auto font-mono text-[0.75rem] leading-relaxed custom-scrollbar" ref="logContainer">
            <div v-if="scheduler.progress.value.length === 0" class="flex flex-col items-center justify-center h-full text-slate-600 dark:text-slate-300 dark:text-slate-300 gap-4 opacity-50">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="7.5 4.21 12 6.81 16.5 4.21"/><polyline points="7.5 19.79 7.5 14.6 3 12"/><polyline points="21 12 16.5 14.6 16.5 19.79"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
              <span class="font-bold">Waiting for execution...</span>
            </div>
            
            <div v-for="(log, i) in scheduler.progress.value" :key="i" class="mb-2 flex gap-3 group">
              <span class="text-slate-700 dark:text-slate-200 dark:text-slate-200 select-none">[{{ (i + 1).toString().padStart(3, '0') }}]</span>
              <span class="text-emerald-400 group-last:text-white group-last:font-black transition-all">
                {{ log }}
              </span>
            </div>

            <div v-if="scheduler.loading.value" class="flex items-center gap-2 text-indigo-400 font-black animate-pulse py-2">
              <span class="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
              PROCESSING_NODES...
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Action Bar -->
    <div class="fixed bottom-0 inset-x-0 bg-white dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 dark:border-slate-800 p-6 flex justify-center z-50">
      <div class="max-w-6xl w-full flex justify-between items-center bg-white dark:bg-slate-900 rounded-[2rem] p-3 shadow-2xl border border-slate-100 dark:border-slate-800 dark:border-slate-800">
        <div class="flex items-center gap-4 pl-6">
          <div class="flex flex-col">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Selected Mode</span>
            <span class="text-sm font-black text-slate-800 dark:text-white dark:text-white">Neural Heuristic Pass</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button 
            @click="$router.push('/')"
            class="px-8 py-3 rounded-2xl text-slate-400 font-bold hover:text-slate-600 dark:text-slate-300 dark:text-slate-300 transition-colors"
            :disabled="scheduler.loading.value"
          >
            Abort
          </button>
          <button 
            @click="runGeneration"
            class="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-[1.25rem] shadow-xl shadow-indigo-100 transition-all flex items-center gap-3"
            :disabled="scheduler.loading.value || !form.name"
          >
            <span v-if="scheduler.loading.value" class="loading loading-spinner loading-xs text-white"></span>
            {{ scheduler.loading.value ? 'OPTIMIZING...' : 'START OPTIMIZATION' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Success Modal Overlay -->
    <Teleport to="body" >
      <div v-if="scheduler.result.value" class="fixed inset-0 bg-slate-900/60 backdrop-blur-lg z-[100] flex items-center justify-center p-6">
        <div class="bg-white dark:bg-slate-900 rounded-[3rem] p-12 max-w-2xl w-full shadow-2xl relative overflow-hidden flex flex-col items-center text-center scale-up-animation">
          <div class="absolute -top-24 -left-24 w-64 h-64 bg-emerald-50 dark:bg-slate-800 rounded-full animate-pulse"></div>
          
          <div class="w-24 h-24 rounded-[2.5rem] bg-emerald-50 dark:bg-slate-8000 text-white flex items-center justify-center shadow-2xl shadow-emerald-200 mb-8 relative z-10">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>

          <h2 class="text-4xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight relative z-10">Optimization Complete</h2>
          <p class="text-slate-500 dark:text-slate-400 dark:text-slate-400 font-medium mt-4 mb-10 w-1/2 relative z-10">
            The neural engine has successfully mapped all physical and faculty constraints with high efficiency.
          </p>

          <div class="grid grid-cols-2 gap-4 w-full mb-12 relative z-10">
            <div class="bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 dark:border-slate-800">
              <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Sessions Placed</span>
              <div class="text-3xl font-black text-slate-800 dark:text-white dark:text-white mt-2">{{ scheduler.result.value.sessionCount }}</div>
            </div>
            <div class="bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 dark:border-slate-800">
              <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Remaining Conflicts</span>
              <div class="text-3xl font-black mt-2" :class="scheduler.result.value.conflictCount > 0 ? 'text-amber-500' : 'text-emerald-500'">
                {{ scheduler.result.value.conflictCount.toString().padStart(2, '0') }}
              </div>
            </div>
          </div>

          <div class="flex gap-4 w-full relative z-10">
             <button @click="scheduler.result.value = null" class="flex-1 px-8 py-5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-white dark:text-white font-bold rounded-2xl transition-colors">
              Reset Engine
            </button>
            <button @click="$router.push(`/timetable/view?id=${scheduler.result.value.schedule.id}`)" class="flex-[1.5] px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all">
              Launch Timetable
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useScheduler } from '~/composables/useScheduler'
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const scheduler = useScheduler()
const logContainer = ref<HTMLElement | null>(null)

const form = ref({
  name: `Schedule ${new Date().toISOString().slice(0, 10)}`,
  useLocalSearch: true,
  useAI: false
})

// Scroll logs to bottom automatically
watch(() => scheduler.progress.value.length, async () => {
  await nextTick()
  if (logContainer.value) {
    logContainer.value.scrollTop = logContainer.value.scrollHeight
  }
})

async function runGeneration() {
  await scheduler.generate(form.value)
  if (scheduler.result.value?.schedule?.id) {
    navigateTo(`/timetable/view?id=${scheduler.result.value.schedule.id}`)
  }
}
</script>
<style></style>
