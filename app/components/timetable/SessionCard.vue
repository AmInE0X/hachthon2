<template>
  <!-- Main Card Container -->
  <div class="h-full rounded-xl shadow-sm border border-slate-50 relative flex flex-col p-3 transition-transform hover:-translate-y-0.5 cursor-grab active:cursor-grabbing overflow-hidden group"
    :class="[cardTheme.bgClass, hasConflict ? 'ring-1 ring-red-400' : '']"
    @mouseenter="showTooltip = true" 
    @mouseleave="showTooltip = false">
    
    <!-- Thick Left Border Color -->
    <div class="absolute left-0 top-0 bottom-0 w-[5px]" :class="[cardTheme.borderClass]"></div>

    <!-- Header Row (Title & Type Pill/Icon) -->
    <div class="flex justify-between items-start gap-1 w-full relative z-10">
      <div class="font-bold text-[0.7rem] leading-tight flex-1 pr-1 truncate" :class="[cardTheme.titleClass]">
        {{ session.course?.code }}: {{ session.course?.name }}
      </div>
      
      <!-- Conflict Alert Icon -->
      <div v-if="hasConflict" class="shrink-0 text-red-500">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      </div>

      <!-- Session Type Pill -->
      <div v-else class="shrink-0 px-1.5 py-0.5 rounded text-[0.55rem] font-bold uppercase tracking-wider" :class="[cardTheme.pillClass]">
        <span v-if="session.type === 'lecture'">Cours</span>
        <span v-else>{{ session.type }}</span>
      </div>
    </div>
    
    <!-- Teacher Info -->
    <div class="text-[0.6rem] font-medium text-slate-500 dark:text-slate-400 dark:text-slate-400 truncate mt-1 relative z-10">
      {{ session.teacher?.full_name || 'Dr. Assigned' }}
    </div>

    <!-- Conflict Specific Error Message -->
    <div v-if="hasConflict" class="bg-red-200/50 text-red-700 text-[0.55rem] font-bold rounded flex items-center gap-1 mt-1.5 px-1 py-0.5 w-fit max-w-full">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-2.5 h-2.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      <span class="truncate">{{ activeConflict?.description || 'Schedule Conflict' }}</span>
    </div>

    <!-- Bottom Row (Room & Subgroup) -->
    <div class="flex justify-between items-end mt-auto pt-2 relative z-10">
      <!-- Room Pill -->
      <span class="bg-white dark:bg-slate-900 rounded px-2 py-1 text-[0.6rem] font-bold text-slate-800 dark:text-white dark:text-white shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 shrink-0">
        {{ session.room?.code || 'Amphi' }}
      </span>
      
      <!-- Group Indicator -->
      <span class="text-[0.6rem] font-bold text-slate-400 shrink-0">
         {{ session.group?.name || 'Group' }}
      </span>
    </div>

    <!-- Hover Tooltip -->
    <Teleport to="body">
      <div v-if="showTooltip" 
        class="fixed z-50 bg-slate-900 border border-slate-700 text-white p-4 rounded-xl shadow-2xl pointer-events-none text-sm w-64 border-l-4"
        :class="hasConflict ? 'border-l-red-500' : 'border-l-indigo-500'"
        :style="tooltipStyle">
        <div class="font-bold border-b border-slate-700 pb-2 mb-2 text-indigo-300">{{ session.course?.name }}</div>
        
        <div v-if="hasConflict" class="mb-3 p-2 bg-red-950/30 border border-red-900/50 rounded-lg">
          <div class="text-[0.65rem] font-black text-red-400 uppercase tracking-widest mb-1">Issue Detected</div>
          <div class="text-xs text-red-200">{{ activeConflict?.description }}</div>
        </div>

        <div class="flex items-center gap-2 mb-1"><span class="w-1.5 h-1.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-8000 rounded-full"></span> <span class="text-slate-400 text-xs">Prof:</span> {{ session.teacher?.full_name }}</div>
        <div class="flex items-center gap-2 mb-1"><span class="w-1.5 h-1.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-8000 rounded-full"></span> <span class="text-slate-400 text-xs">Room:</span> {{ session.room?.code }} ({{ session.room?.type }})</div>
        <div class="flex items-center gap-2 mb-2"><span class="w-1.5 h-1.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-8000 rounded-full"></span> <span class="text-slate-400 text-xs">Group:</span> {{ session.group?.name }}</div>
        <div class="inline-block px-2 py-0.5 rounded text-[0.65rem] font-bold uppercase tracking-wider bg-slate-800 text-slate-200 border border-slate-700">{{ session.type }}</div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMouse } from '@vueuse/core'
import type { Session } from '~~/types/index'

const props = defineProps<{
  session: Session
}>()

const showTooltip = ref(false)
const { x, y } = useMouse()

const conflictStore = useConflictsStore()

const activeConflict = computed(() => {
  return conflictStore.conflicts.find(c => !c.resolved && c.session_ids.includes(props.session.id))
})

const hasConflict = computed(() => !!activeConflict.value)

const cardTheme = computed(() => {
  if (hasConflict.value) {
    return {
      bgClass: 'bg-red-50/80',
      borderClass: 'bg-red-50 dark:bg-slate-8000',
      titleClass: 'text-red-900',
      pillClass: 'bg-red-100 text-red-600'
    }
  }

  switch(props.session.type) {
    case 'lecture': 
      return {
        bgClass: 'bg-blue-50/80',
        borderClass: 'bg-blue-600',
        titleClass: 'text-blue-900',
        pillClass: 'bg-blue-200/60 text-blue-700'
      }
    case 'td': 
      return {
        bgClass: 'bg-emerald-50/80',
        borderClass: 'bg-emerald-50 dark:bg-slate-8000',
        titleClass: 'text-emerald-900',
        pillClass: 'bg-emerald-200/60 text-emerald-700'
      }
    case 'tp': 
      return {
        bgClass: 'bg-amber-50/80',
        borderClass: 'bg-orange-400',
        titleClass: 'text-amber-900',
        pillClass: 'bg-amber-200/60 text-amber-700'
      }
    default: 
      return {
        bgClass: 'bg-slate-50 dark:bg-slate-800 dark:bg-slate-800',
        borderClass: 'bg-slate-400',
        titleClass: 'text-slate-800 dark:text-white dark:text-white',
        pillClass: 'bg-slate-200 text-slate-600 dark:text-slate-300 dark:text-slate-300'
      }
  }
})

const tooltipStyle = computed(() => ({
  top: `${y.value + 15}px`,
  left: `${x.value + 15}px`
}))
</script>

<style scoped>
.session-card {
  min-height: 80px;
}
</style>
