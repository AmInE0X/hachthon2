<template>
  <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm relative overflow-hidden group">
    <div class="absolute -right-10 -top-10 w-32 h-32 bg-indigo-50 dark:bg-slate-800 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
    
    <div class="relative z-10 flex justify-between items-end mb-8">
      <div>
        <div class="flex items-center gap-2 mb-2">
            <span class="text-[0.6rem] font-bold text-indigo-500 uppercase tracking-widest bg-indigo-50 dark:bg-slate-800 px-2 py-0.5 rounded-full">System Load</span>
            <div class="w-1.5 h-1.5 rounded-full bg-emerald-50 dark:bg-slate-8000 animate-pulse"></div>
        </div>
        <h3 class="text-2xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight">Campus Occupancy</h3>
      </div>
      <div v-if="loading" class="loading loading-spinner loading-md text-indigo-500"></div>
    </div>

    <!-- Heatmap Grid -->
    <div class="relative z-10 overflow-x-auto no-scrollbar">
      <div class="min-w-[600px]">
        <!-- Header (Slots) -->
        <div class="grid grid-cols-[100px_repeat(6,1fr)] gap-2 mb-3">
          <div class="flex items-end text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest pb-1">Day</div>
          <div v-for="i in 6" :key="i" class="text-center text-[0.65rem] font-black text-slate-400 uppercase tracking-widest">
            S{{ i }}
          </div>
        </div>

        <!-- Heatmap Rows -->
        <div v-if="!loading && heatmapData.length" class="space-y-2">
           <div v-for="dayRow in heatmapData" :key="dayRow.day" class="grid grid-cols-[100px_repeat(6,1fr)] gap-2">
              <div class="flex items-center text-xs font-black text-slate-700 dark:text-slate-200 dark:text-slate-200">{{ dayRow.day.substring(0, 3) }}</div>
              
              <div 
                v-for="slot in dayRow.slots" 
                :key="slot.slotIndex"
                class="h-10 rounded-xl transition-all hover:scale-105 cursor-crosshair flex items-center justify-center relative group/cell"
                :class="getDensityColor(slot.density)"
              >
                  <span class="text-[0.6rem] font-black mix-blend-overlay text-slate-900 dark:text-white/40 opacity-0 group-hover/cell:opacity-100 transition-opacity">
                     {{ slot.count }}
                  </span>
                  
                  <!-- Tooltip -->
                  <div class="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[0.65rem] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover/cell:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl">
                      {{ slot.count }} Sessions
                  </div>
              </div>
           </div>
        </div>

        <!-- Empty State -->
        <div v-if="!loading && !heatmapData.length" class="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-[2rem]">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-slate-300 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
            <span class="text-sm font-bold text-slate-400">No active matrix found</span>
        </div>
      </div>
    </div>
    
    <!-- Legend -->
    <div class="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between relative z-10">
        <span class="text-[0.6rem] font-black text-slate-300 uppercase tracking-widest">Density Legend</span>
        <div class="flex items-center gap-2">
            <div class="w-16 h-2 rounded-full bg-gradient-to-r from-slate-100 via-indigo-200 to-indigo-600"></div>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  heatmapData: any[]
  loading: boolean
}>()

function getDensityColor(density: number) {
  if (density === 0) return 'bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 shadow-inner'
  if (density < 0.3) return 'bg-indigo-100 shadow-sm'
  if (density < 0.6) return 'bg-indigo-300 shadow-md'
  if (density < 0.8) return 'bg-indigo-50 dark:bg-slate-8000 shadow-lg'
  return 'bg-indigo-600 shadow-xl'
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
