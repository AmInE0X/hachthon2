<template>
  <div class="flex flex-col h-full bg-[#f8fafc] p-6 lg:p-8 overflow-y-auto">
    <!-- Header Row -->
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-2 text-sm font-bold">
        <span class="text-slate-400 cursor-pointer hover:text-indigo-600">Timetable</span>
        <span class="text-slate-300">/</span>
        <span class="text-indigo-600">View</span>
      </div>
      <div class="flex items-center gap-4">
        <div class="relative">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 absolute left-3 top-2.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input type="text" placeholder="Search sessions.." class="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-100 w-64 text-slate-600 font-medium placeholder-slate-400" />
        </div>
      </div>
    </div>

    <!-- Filter & Controls Toolbar -->
    <div class="bg-indigo-50/50 p-2 rounded-2xl mb-6 ">
      <div class="bg-indigo-600 rounded-xl p-1 inline-flex mb-3 ml-2 mt-2 shadow-sm">
        <button 
          v-for="mode in ['group', 'teacher', 'room', 'department']" 
          :key="mode"
          @click="viewPerspective = mode"
          class="px-6 py-1.5 rounded-lg text-xs font-bold transition-all"
          :class="viewPerspective === mode ? 'bg-indigo-500 text-white shadow-md' : 'text-indigo-200 hover:text-white'"
        >
          By {{ mode.charAt(0).toUpperCase() + mode.slice(1) }}
        </button>
      </div>

      <div class="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-[#f1f5f9] ">
        <div class="flex items-center gap-6">
          <div class="flex items-center gap-3">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest pl-2">Selection</span>
            <select v-model="selectionId" class="text-sm font-bold text-slate-800 border border-slate-200 rounded-lg px-3 py-1.5 bg-white cursor-pointer hover:bg-slate-50 outline-none focus:ring-4 focus:ring-indigo-50 min-w-[200px]">
              <option value="" disabled>Select {{ viewPerspective }}</option>
              <option v-for="item in selectionList" :key="item.id" :value="item.id">
                {{ item.name || item.full_name || item.code }}
              </option>
            </select>
          </div>
          
          <div class="flex items-center gap-3">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest pl-1">Semester Week</span>
            <div class="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden shadow-sm mx-1">
              <button class="px-3 py-1.5 hover:bg-slate-50 border-r border-slate-200 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <span class="px-4 py-1.5 text-sm font-bold text-slate-800 cursor-pointer hover:bg-slate-50">Week 42 (Oct 16 - 20)</span>
              <button class="px-3 py-1.5 hover:bg-slate-50 border-l border-slate-200 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button class="btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm gap-2 px-5 min-h-0 h-10 rounded-lg font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
            Filters
          </button>
          <button @click="navigateTo('/data')" class="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none min-h-0 h-10 gap-2 px-6 mr-3 shadow-md shadow-indigo-200 rounded-lg font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            New Session
          </button>
        </div>
      </div>
    </div>

    <!-- Grid Container -->
    <div v-if="timetableStore.loading" class="flex justify-center items-center h-64 bg-white rounded-2xl border border-slate-100 shadow-sm">
      <span class="loading loading-ring loading-lg text-indigo-600"></span>
    </div>
    <div v-else-if="!scheduleId" class="flex flex-col justify-center items-center h-64 bg-white rounded-2xl border border-slate-100 shadow-sm gap-4">
      <span class="text-slate-500 font-bold">No schedule specified. Please generate one first.</span>
      <button class="btn bg-indigo-600 text-white min-h-0 h-10" @click="$router.push('/timetable')">Go to Generator</button>
    </div>
    <div v-else class="flex-1 bg-white rounded-3xl shadow-sm border border-[#f1f5f9] overflow-hidden flex flex-col relative pb-32">
      <div class="flex-1 overflow-auto" ref="gridContainer">
        <Grid 
          :sessions="filteredSessions" 
          :timeslots="entitiesStore.timeslots" 
          :days="['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']"
          @move-session="handleMoveSession"
        />
      </div>
      
      <!-- Purple Floating AI Button -->
      <button class="absolute right-6 bottom-36 w-14 h-14 bg-indigo-500 hover:bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-200 text-white flex items-center justify-center transition-transform hover:scale-105 z-20" @click="$router.push('/ai-assistant')">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>
      </button>

      <!-- Bottom Stats Bar -->
      <div class="absolute bottom-0 inset-x-0 bg-transparent p-6 pointer-events-none flex gap-4 items-end">
        
        <div class="pointer-events-auto bg-white border border-indigo-100 rounded-2xl p-4 flex flex-col justify-between w-48 shadow-xl shadow-indigo-100/50">
          <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Selected Sessions</span>
          <div class="mt-2 flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 tracking-tight leading-none text-left w-full h-8 overflow-hidden block">{{ filteredSessions.length }}</span>
            <span class="text-[0.65rem] font-bold text-slate-400">/ week</span>
          </div>
        </div>

        <div class="pointer-events-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-between w-48 shadow-sm">
          <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Total Hours</span>
          <div class="mt-2 flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 tracking-tight leading-none text-left w-full h-8 overflow-hidden block">{{ (filteredSessions.length * 1.5).toFixed(1) }}</span>
          </div>
        </div>

        <div class="pointer-events-auto bg-red-50/50 border border-red-100 rounded-2xl p-4 flex flex-col justify-between w-48 shadow-sm">
          <span class="text-[0.6rem] font-bold text-red-500 uppercase tracking-widest">Active Conflicts</span>
          <div class="mt-2 flex items-baseline gap-2">
            <span class="text-3xl font-black text-red-600 tracking-tight leading-none text-left w-full h-8 overflow-hidden block">
              {{ conflictStore.conflicts.filter(c => !c.resolved).length }}
            </span>
          </div>
        </div>

        <div class="pointer-events-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-between w-48 shadow-sm">
          <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Utilization</span>
          <div class="mt-2 flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 tracking-tight leading-none text-left w-full h-8 overflow-hidden block">84%</span>
          </div>
        </div>

        <div class="flex-1"></div>

        <div class="pointer-events-auto flex flex-col gap-3">
          <button class="btn bg-slate-800 hover:bg-slate-900 border-none text-white shadow-xl shadow-slate-200 min-h-0 h-12 px-8 rounded-xl font-bold">
            Sync with LMS
          </button>
          <button @click="exportToPDF" class="btn bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 shadow-sm min-h-0 h-12 px-8 rounded-xl font-bold">
            Print Schedule
          </button>
        </div>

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

const viewPerspective = ref<'group' | 'teacher' | 'room' | 'all'>('all')
const selectionId = ref('')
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

const selectionList = computed(() => {
  if (viewPerspective.value === 'group') return entitiesStore.groups
  if (viewPerspective.value === 'teacher') return entitiesStore.teachers
  if (viewPerspective.value === 'room') return entitiesStore.rooms
  return []
})

const filteredSessions = computed(() => {
  let s = timetableStore.sessions
  if (!selectionId.value || viewPerspective.value === 'all') return s
  
  if (viewPerspective.value === 'group') return s.filter(x => x.group_id === selectionId.value)
  if (viewPerspective.value === 'teacher') return s.filter(x => x.teacher_id === selectionId.value)
  if (viewPerspective.value === 'room') return s.filter(x => x.room_id === selectionId.value)
  
  return s
})

async function handleMoveSession({ sessionId, newSlotId, day }: { sessionId: string, newSlotId: string, day: string }) {
  // Simple re-assignment for the demo
  // In a real app we'd trigger a conflict check and send a PATCH to DB
  
  // Find a reasonably sized free room in that slot or default to same room
  const supabase = useSupabaseClient()
  await (supabase.from('sessions') as any).update({ timeslot_id: newSlotId }).eq('id', sessionId)
  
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
