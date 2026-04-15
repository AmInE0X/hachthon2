<template>
  <div class="flex flex-col h-full bg-base-200/30 p-2 md:p-6 gap-6">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-base-content flex items-center gap-3">
          Schedule Grid
          <span v-if="timetableStore.currentSchedule" class="badge badge-primary">{{ timetableStore.currentSchedule.name }}</span>
        </h1>
        <p class="text-base-content/70">Drag and drop sessions to apply manual overrides.</p>
      </div>
      <div class="flex gap-2">
        <button class="btn btn-outline" @click="$router.push('/conflicts')">
          View Conflicts 
          <span v-if="conflictStore.conflicts.length" class="badge badge-error">{{ conflictStore.conflicts.length }}</span>
        </button>
        <button class="btn btn-secondary flex gap-2" @click="exportToPDF">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
          Export PDF
        </button>
      </div>
    </div>

    <div v-if="timetableStore.loading" class="flex justify-center items-center h-64">
      <span class="loading loading-ring loading-lg text-primary"></span>
    </div>

    <div v-else-if="!scheduleId" class="alert alert-warning">
      <span>No schedule specified. Please generate one first.</span>
      <button class="btn btn-sm" @click="$router.push('/timetable')">Go to Generator</button>
    </div>

    <div v-else class="card bg-base-100 shadow-xl flex-1 flex flex-col min-h-0">
      <div class="p-4 border-b border-base-200 flex justify-between items-center bg-base-100 sticky top-0 z-20">
        <div class="tabs tabs-boxed bg-base-200">
          <a class="tab" :class="{'tab-active': viewMode === 'all'}" @click="viewMode = 'all'">Global View</a>
          <a class="tab" :class="{'tab-active': viewMode === 'teacher'}" @click="viewMode = 'teacher'">By Teacher</a>
          <a class="tab" :class="{'tab-active': viewMode === 'room'}" @click="viewMode = 'room'">By Room</a>
        </div>

        <select v-if="viewMode !== 'all'" v-model="selectedFilter" class="select select-bordered select-sm w-full max-w-xs">
          <option disabled value="">Select {{ viewMode === 'teacher' ? 'Teacher' : 'Room' }}</option>
          <option v-for="opt in filterOptions" :key="opt.id" :value="opt.id">{{ opt.name || opt.code }}</option>
        </select>
      </div>
      
      <div class="flex-1 p-4 overflow-auto" ref="gridContainer">
        <Grid 
          :sessions="filteredSessions" 
          :timeslots="entitiesStore.timeslots" 
          :days="['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']"
          @move-session="handleMoveSession"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTimetableStore } from '~/stores/timetable'
import { useEntitiesStore } from '~/stores/entities'
import { useConflictsStore } from '~/stores/conflicts'
import { useExport } from '~/composables/useExport'
import Grid from '~/components/timetable/Grid.vue'
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const route = useRoute()
const timetableStore = useTimetableStore()
const entitiesStore = useEntitiesStore()
const conflictStore = useConflictsStore()
const { exportPDF } = useExport()

const scheduleId = computed(() => route.query.id as string)

const viewMode = ref<'all' | 'teacher' | 'room'>('all')
const selectedFilter = ref('')
const gridContainer = ref<HTMLElement | null>(null)

onMounted(async () => {
  await entitiesStore.fetchAll()
  if (scheduleId.value) {
    await Promise.all([
      timetableStore.fetchSchedule(scheduleId.value),
      conflictStore.fetchConflicts(scheduleId.value)
    ])
  }
})

const filterOptions = computed(() => {
  if (viewMode.value === 'teacher') return entitiesStore.teachers
  if (viewMode.value === 'room') return entitiesStore.rooms
  return []
})

const filteredSessions = computed(() => {
  let s = timetableStore.sessions
  if (viewMode.value === 'teacher' && selectedFilter.value) {
    s = s.filter(x => x.teacher_id === selectedFilter.value)
  }
  if (viewMode.value === 'room' && selectedFilter.value) {
    s = s.filter(x => x.room_id === selectedFilter.value)
  }
  return s
})

async function handleMoveSession({ sessionId, newSlotId, day }: { sessionId: string, newSlotId: string, day: string }) {
  // Simple re-assignment for the demo
  // In a real app we'd trigger a conflict check and send a PATCH to DB
  
  // Find a reasonably sized free room in that slot or default to same room
  const supabase = useSupabaseClient()
  await supabase.from('sessions').update({ timeslot_id: newSlotId }).eq('id', sessionId)
  
  // Optimistic UI update
  timetableStore.updateSessionLocally(sessionId, newSlotId, timetableStore.sessions.find(s=>s.id === sessionId)?.room_id!)
  
  // Re-fetch conflicts
  await conflictStore.fetchConflicts(scheduleId.value)
}

function exportToPDF() {
  if (gridContainer.value) {
    exportPDF(gridContainer.value, `timetable_${viewMode.value}.pdf`)
  }
}
</script>
