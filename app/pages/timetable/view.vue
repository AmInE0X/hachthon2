<template>
  <div class="flex flex-col h-full bg-[#f8fafc] p-6 lg:p-8 overflow-y-auto">
    <!-- Header Row -->
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-2 text-sm font-bold">
        <span class="text-slate-400 cursor-pointer hover:text-indigo-600" @click="navigateTo('/timetable')">Timetable</span>
        <span class="text-slate-300">/</span>
        <span v-if="selectionId && selectedItemName" class="text-slate-400 capitalize">{{ viewPerspective }}</span>
        <span v-if="selectionId && selectedItemName" class="text-slate-300">/</span>
        <span class="text-indigo-600 font-black">{{ selectedItemName || 'Global View' }}</span>
      </div>
      <div class="flex items-center gap-4">
        <div class="relative">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 absolute left-3 top-2.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search course or teacher..." 
            class="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-100 w-64 text-slate-900 font-bold placeholder-slate-400" 
          />
        </div>
      </div>
    </div>

    <!-- Filter & Controls Toolbar -->
    <div class="bg-indigo-50/50 p-2 rounded-2xl mb-6 ">
      <div class="bg-indigo-600 rounded-xl p-1 inline-flex mb-3 ml-2 mt-2 shadow-sm">
        <button 
          v-for="mode in ['all', 'group', 'teacher', 'room']" 
          :key="mode"
          @click="viewPerspective = mode"
          class="px-6 py-1.5 rounded-lg text-xs font-bold transition-all uppercase tracking-widest"
          :class="viewPerspective === mode ? 'bg-indigo-500 text-white shadow-md' : 'text-indigo-200 hover:text-white'"
        >
          By {{ mode }}
        </button>
      </div>

      <div class="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-[#f1f5f9] ">
        <div class="flex items-center gap-6">
          <div class="flex items-center gap-3" v-if="viewPerspective !== 'all'">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest pl-2">Current {{ viewPerspective }}</span>
            <select v-model="selectionId" class="text-sm font-bold text-slate-900 border border-slate-200 rounded-lg px-3 py-1.5 bg-white cursor-pointer hover:bg-slate-50 outline-none focus:ring-4 focus:ring-indigo-50 min-w-[200px]">
              <option value="">Select {{ viewPerspective }}</option>
              <option v-for="item in selectionList" :key="item.id" :value="item.id">
                {{ item.name || item.full_name || item.code }}
              </option>
            </select>
          </div>
          
          <div class="flex items-center gap-3">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest pl-1">Target Schedule</span>
            <div class="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden shadow-sm mx-1">
              <span class="px-4 py-1.5 text-xs font-bold text-indigo-600">{{ timetableStore.currentSchedule?.name || 'Loading...' }}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button @click="navigateTo('/conflicts?id=' + scheduleId)" class="btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm gap-2 px-5 min-h-0 h-10 rounded-lg font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            Review Conflicts
          </button>
          <button @click="navigateTo('/data')" class="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none min-h-0 h-10 gap-2 px-6 mr-3 shadow-md shadow-indigo-200 rounded-lg font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Edit Base Data
          </button>
        </div>
      </div>
    </div>

    <!-- Grid Container -->
    <div v-if="timetableStore.loading" class="flex flex-col justify-center items-center h-96 bg-white rounded-3xl border border-slate-100 shadow-sm">
      <span class="loading loading-ring loading-lg text-indigo-600 mb-4"></span>
      <p class="text-xs font-black text-slate-400 uppercase tracking-widest">Compiling Neural Grid...</p>
    </div>
    <div v-else-if="!scheduleId" class="flex flex-col justify-center items-center h-96 bg-white rounded-3xl border border-slate-100 shadow-sm gap-4">
      <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
      </div>
      <p class="text-slate-500 font-black uppercase tracking-widest text-sm">No schedule selection detected</p>
      <button class="btn bg-indigo-600 text-white border-none px-8 font-black rounded-xl hover:bg-indigo-700" @click="navigateTo('/timetable')">Select Schedule</button>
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
      <button class="absolute right-6 bottom-36 w-14 h-14 bg-indigo-500 hover:bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-200 text-white flex items-center justify-center transition-transform hover:scale-105 z-20" @click="navigateTo('/conflicts?id=' + scheduleId)">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      </button>

      <!-- Bottom Stats Bar -->
      <div class="absolute bottom-0 inset-x-0 bg-transparent p-6 pointer-events-none flex gap-4 items-end">
        
        <div class="pointer-events-auto bg-white border border-indigo-100 rounded-2xl p-4 flex flex-col justify-between w-52 shadow-xl shadow-indigo-100/50">
          <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Active Sessions</span>
          <div class="mt-2 flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 tracking-tight leading-none h-8 overflow-hidden block">{{ filteredSessions.length }}</span>
            <span class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Count</span>
          </div>
        </div>

        <div class="pointer-events-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-between w-52 shadow-sm">
          <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Total Weekly Load</span>
          <div class="mt-2 flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 tracking-tight leading-none h-8 overflow-hidden block">{{ (filteredSessions.length * 1.5).toFixed(1) }}</span>
            <span class="text-[0.65rem] font-bold text-slate-400">Hours</span>
          </div>
        </div>

        <div class="pointer-events-auto bg-red-50/50 border border-red-100 rounded-2xl p-4 flex flex-col justify-between w-52 shadow-sm">
          <span class="text-[0.6rem] font-bold text-red-500 uppercase tracking-widest">Security Audit</span>
          <div class="mt-2 flex items-baseline gap-2">
            <span class="text-3xl font-black text-red-600 tracking-tight leading-none h-8 overflow-hidden block">
              {{ conflictStore.conflicts.filter(c => !c.resolved).length }}
            </span>
            <span class="text-[0.65rem] font-bold text-red-400 uppercase tracking-widest">Conflicts</span>
          </div>
        </div>

        <div class="pointer-events-auto bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-between w-52 shadow-sm">
          <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">Slot Utilization</span>
          <div class="mt-2 flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 tracking-tight leading-none h-8 overflow-hidden block">{{ utilization }}%</span>
            <span class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Ratio</span>
          </div>
        </div>

        <div class="flex-1"></div>

        <div class="pointer-events-auto flex flex-col gap-3">
           <button @click="exportToPDF" class="btn bg-slate-800 hover:bg-slate-900 border-none text-white shadow-xl shadow-slate-200 min-h-0 h-14 px-8 rounded-2xl font-black tracking-widest text-xs uppercase">
            Export Intelligence
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTimetableStore } from '~/stores/timetable'
import { useEntitiesStore } from '~/stores/entities'
import { useConflictsStore } from '~/stores/conflicts'
import { useExport } from '~/composables/useExport'
import Grid from '~/components/timetable/Grid.vue'
import { definePageMeta, useSupabaseClient, navigateTo } from '#imports'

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
const searchQuery = ref('')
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

// Reset selection when perspective changes
watch(viewPerspective, () => {
  selectionId.value = ''
})

const selectionList = computed(() => {
  if (viewPerspective.value === 'group') return entitiesStore.groups
  if (viewPerspective.value === 'teacher') return entitiesStore.teachers
  if (viewPerspective.value === 'room') return entitiesStore.rooms
  return []
})

const selectedItemName = computed(() => {
  if (viewPerspective.value === 'all' || !selectionId.value) return null
  const list = selectionList.value as any[]
  const item = list.find(it => it.id === selectionId.value)
  return item ? (item.name || item.full_name || item.code) : null
})

const filteredSessions = computed(() => {
  let s = timetableStore.sessions
  
  // Perspective Filter
  if (selectionId.value && viewPerspective.value !== 'all') {
    if (viewPerspective.value === 'group') s = s.filter(x => x.group_id === selectionId.value)
    else if (viewPerspective.value === 'teacher') s = s.filter(x => x.teacher_id === selectionId.value)
    else if (viewPerspective.value === 'room') s = s.filter(x => x.room_id === selectionId.value)
  }

  // Search Filter
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    s = s.filter(x => {
        return x.course?.name?.toLowerCase().includes(q) || 
               x.course?.code?.toLowerCase().includes(q) || 
               x.teacher?.full_name?.toLowerCase().includes(q)
    })
  }
  
  return s
})

const utilization = computed(() => {
  if (filteredSessions.value.length === 0) return 0
  // Standard academic week has 30 slots (6 slots * 5 days)
  const ratio = (filteredSessions.value.length / 30) * 100
  return Math.min(Math.round(ratio), 100)
})

async function handleMoveSession({ sessionId, newSlotId, day }: { sessionId: string, newSlotId: string, day: string }) {
  try {
    const supabase = useSupabaseClient()
    const { error } = await (supabase.from('sessions') as any).update({ timeslot_id: newSlotId }).eq('id', sessionId)
    
    if (error) throw error

    // Optimistic UI update
    const currentSession = timetableStore.sessions.find(s => s.id === sessionId)
    if (currentSession) {
        timetableStore.updateSessionLocally(sessionId, newSlotId, currentSession.room_id!)
    }
    
    // Re-fetch conflicts for the real deal
    await conflictStore.fetchConflicts(scheduleId.value)
  } catch (err) {
    console.error('Failed to move session:', err)
    alert('Failed to update session. Please check your connection.')
  }
}

function exportToPDF() {
  if (gridContainer.value) {
    exportPDF(gridContainer.value, `timetable_${viewPerspective.value}_${selectedItemName.value || 'global'}.pdf`)
  }
}
</script>

<style scoped>
/* Scoped styles for grid refinements */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: #f1f5f9;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
