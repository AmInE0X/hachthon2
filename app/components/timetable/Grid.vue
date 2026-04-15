<template>
  <div class="w-full bg-white dark:bg-slate-900 h-full relative" :style="gridStyle">
    
    <!-- Top Left Empty Corner -->
    <div class="sticky top-0 left-0 z-30 bg-[#f8fafc] dark:bg-slate-950 border-b border-r border-[#f1f5f9] flex items-center justify-center">
      <div class="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      </div>
    </div>
    
    <!-- Day headers -->
    <div v-for="(day, i) in days" :key="day" class="sticky top-0 z-20 bg-white dark:bg-slate-900 border-b border-r border-[#f1f5f9] flex flex-col items-center justify-center py-4">
      <span class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">{{ day }}</span>
      <span class="text-sm font-black text-slate-800 dark:text-white dark:text-white">Oct {{ 16 + i }}</span>
    </div>
    
    <!-- Time slots mapping -->
    <template v-for="(slot, slotIndex) in timeslots" :key="slot.id">
      
      <!-- Inject Lunch Divider if it's the gap between morning and afternoon (mocked with slotIndex here, typically you'd check hours) -->
      <div v-if="slotIndex === 3" class="col-span-full h-8 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border-b border-[#f1f5f9] flex items-center justify-center z-10 relative mt-4 mb-4">
        <div class="absolute inset-x-0 h-px bg-slate-200 border-dashed border-t"></div>
        <span class="bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 px-4 text-[0.55rem] font-bold text-slate-400 uppercase tracking-[0.2em] relative z-10">Institutional Lunch Period</span>
      </div>

      <!-- Time Label vertically grouped -->
      <div class="sticky left-0 z-10 bg-white dark:bg-slate-900 border-r border-b border-[#f1f5f9] flex flex-col items-center justify-center p-4">
        <span class="text-sm font-black text-slate-800 dark:text-white dark:text-white">{{ slot.start_time.substring(0, 5) }}</span>
        <!-- Small am/pm or descriptive text -->
        <span class="text-[0.6rem] font-bold text-slate-400 italic mt-0.5">{{ parseInt(slot.start_time) < 12 ? 'Morning' : 'Afternoon' }}</span>
      </div>
      
      <!-- Grid Cells -->
      <div v-for="day in days" :key="`${slot.id}-${day}`" 
        class="relative min-h-[140px] border-b border-r border-[#f1f5f9] transition-colors p-2" 
        :class="{ 'bg-slate-50 dark:bg-slate-800 dark:bg-slate-800/50': !hasSession(slot.id, day), 'hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800': true }"
        @dragover.prevent 
        @dragenter.prevent="dragHover = `${slot.id}-${day}`"
        @dragleave.prevent="dragHover = null"
        @drop="onDrop($event, slot.id, day)">
        
        <div v-if="dragHover === `${slot.id}-${day}`" class="absolute inset-2 border-2 border-indigo-400 border-dashed rounded-xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center z-0">
           <span class="text-xs font-bold text-indigo-400">Drop session here</span>
        </div>

        <div v-else-if="!hasSession(slot.id, day)" class="absolute inset-2 border border-slate-200 dark:border-slate-700 dark:border-slate-700 border-dashed rounded-xl flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
           <span class="text-[0.65rem] font-bold text-slate-400">Drop session here</span>
        </div>

        <div class="h-full flex flex-col gap-2">
          <SessionCard 
            v-for="session in getSessions(slot.id, day)" 
            :key="session.id"
            :session="session"
            class="z-10 flex-1"
            draggable="true" 
            @dragstart="onDragStart($event, session)" />
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Session, Timeslot } from '~~/types/index'

const props = defineProps<{
  sessions: Session[],
  timeslots: Timeslot[],
  days: string[]
}>()

const emit = defineEmits(['move-session'])

const dragHover = ref<string | null>(null)

const gridStyle = computed(() => {
  return {
    gridTemplateColumns: `80px repeat(${props.days.length}, minmax(180px, 1fr))`
  }
})

function getSessions(slotId: string, day: string): Session[] {
  return props.sessions.filter(s => {
    const sSlot = props.timeslots.find(t => t.id === s.timeslot_id)
    return sSlot && sSlot.id === slotId && sSlot.day === day
  })
}

function hasSession(slotId: string, day: string): boolean {
  return getSessions(slotId, day).length > 0
}

function onDragStart(event: DragEvent, session: Session) {
  if (event.dataTransfer) {
    event.dataTransfer.setData('text/plain', session.id)
    event.dataTransfer.effectAllowed = 'move'
  }
}

function onDrop(event: DragEvent, newSlotId: string, day: string) {
  dragHover.value = null
  const sessionId = event.dataTransfer?.getData('text/plain')
  if (sessionId) {
    emit('move-session', { sessionId, newSlotId, day })
  }
}
</script>

<style scoped>
/* No extra grid styles needed, Tailwind handles grid flow via inline styles */
</style>
