<template>
  <div class="overflow-x-auto bg-base-200/50 p-4 rounded-xl shadow-inner">
    <div class="grid timetable-grid" :style="gridStyle">
      <!-- Top Left Empty Corner -->
      <div class="bg-base-300 rounded-tl-lg sticky top-0 left-0 z-20 border-b border-r border-base-100"></div>
      
      <!-- Day headers -->
      <div v-for="day in days" :key="day" class="day-header bg-base-300 text-center font-bold p-3 sticky top-0 z-10 border-b border-r border-base-100">
        {{ day }}
      </div>
      
      <!-- Time labels + cells -->
      <template v-for="slot in timeslots" :key="slot.id">
        <!-- Time Label -->
        <div class="time-label bg-base-300 text-sm font-medium flex items-center justify-center p-2 sticky left-0 z-10 border-b border-r border-base-100">
          {{ slot.start_time }} – {{ slot.end_time }}
        </div>
        
        <!-- Grid Cells -->
        <div v-for="day in days" :key="`${slot.id}-${day}`" 
          class="cell relative min-h-[100px] border-b border-r border-base-300/50 hover:bg-base-100 transition-colors" 
          :class="{ 'bg-base-200/30': !hasSession(slot.id, day) }"
          @dragover.prevent 
          @dragenter.prevent="dragHover = `${slot.id}-${day}`"
          @dragleave.prevent="dragHover = null"
          @drop="onDrop($event, slot.id, day)">
          
          <div v-if="dragHover === `${slot.id}-${day}`" class="absolute inset-0 bg-primary/20 border-2 border-primary border-dashed z-0 rounded-md m-1 pointer-events-none"></div>

          <SessionCard 
            v-for="session in getSessions(slot.id, day)" 
            :key="session.id"
            :session="session"
            class="z-10 relative"
            draggable="true" 
            @dragstart="onDragStart($event, session)" />
        </div>
      </template>
    </div>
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
.timetable-grid {
  display: grid;
  border-radius: 0.5rem;
  overflow: hidden;
  border-left: 1px solid var(--fallback-bc,oklch(var(--b1)));
  border-top: 1px solid var(--fallback-bc,oklch(var(--b1)));
}
</style>
