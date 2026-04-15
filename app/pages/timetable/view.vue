<template>
  <div class="flex flex-col h-screen bg-[#f8fafc] dark:bg-slate-950 dark:bg-slate-950 overflow-hidden">
    <!-- Top Action Bar -->
    <div class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 dark:border-slate-700 px-8 py-4 flex items-center justify-between shrink-0 z-50">
      <div class="flex items-center gap-6">
        <div>
          <div class="text-[0.6rem] font-black text-slate-300 uppercase tracking-[0.3em] mb-1">Global Perspective</div>
          <div class="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex">
            <button 
              v-for="mode in ['all', 'group', 'teacher', 'room']" 
              :key="mode"
              @click="viewPerspective = (mode as any)"
              class="px-5 py-1.5 rounded-lg text-xs font-black transition-all uppercase tracking-widest"
              :class="viewPerspective === mode ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:text-slate-300 dark:text-slate-300'"
            >
              {{ mode }}
            </button>
          </div>
        </div>

        <div v-if="viewPerspective !== 'all'">
            <div class="text-[0.6rem] font-black text-slate-300 uppercase tracking-[0.3em] mb-1">Target Selection</div>
            <select v-model="selectionId" class="bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border-none rounded-xl px-4 py-2 text-xs font-black text-slate-700 dark:text-slate-200 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-100 min-w-[200px] appearance-none cursor-pointer">
              <option value="">Select {{ viewPerspective }}...</option>
              <option v-for="item in selectionList" :key="item.id" :value="item.id">
                {{ (item as any).name || (item as any).full_name || (item as any).code }}
              </option>
            </select>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <div class="relative">
           <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 absolute left-3 top-2.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
           <input type="text" v-model="searchQuery" placeholder="Filter neural grid..." class="bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-2 pl-9 pr-4 text-xs font-bold text-slate-600 dark:text-slate-300 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-100 w-64" />
        </div>
        <button @click="navigateTo('/admin')" class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white hover:bg-slate-800 transition-colors shadow-lg">
             <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </button>
      </div>
    </div>

    <!-- Main Table Container -->
    <div class="flex-1 overflow-auto relative no-scrollbar" id="grid-container">
      <table class="w-full border-separate border-spacing-0 table-fixed min-w-[1200px]">
        <thead>
          <tr class="sticky top-0 z-40">
            <!-- Top-Left Corner Cell -->
            <th class="sticky left-0 top-0 z-50 bg-white dark:bg-slate-900 border-b border-r border-slate-200 dark:border-slate-700 dark:border-slate-700 w-24 h-16">
                 <div class="flex flex-col items-center justify-center text-[0.55rem] font-black text-slate-300 uppercase tracking-widest leading-none">
                     <span>Time</span>
                     <div class="h-px bg-slate-100 dark:bg-slate-800 w-8 my-2"></div>
                     <span>Day</span>
                 </div>
            </th>
            <!-- Day Headers -->
            <th 
              v-for="day in days" 
              :key="day" 
              class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 dark:border-slate-700 h-16 px-6 text-left transition-colors"
            >
              <div class="flex items-center gap-3">
                 <div class="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
                 <div>
                    <span class="block text-[0.6rem] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Academic</span>
                    <span class="text-xl font-black text-slate-800 dark:text-white dark:text-white uppercase tracking-tight leading-none">{{ day }}</span>
                 </div>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="slot in timeslots" :key="slot.id" class="group">
            <!-- Time Sidebar (Sticky Left) -->
            <td class="sticky left-0 z-30 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 dark:border-slate-700 p-4 h-32 group-hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 transition-colors">
               <div class="flex flex-col items-center justify-center h-full">
                  <span class="text-sm font-black text-slate-800 dark:text-white dark:text-white leading-none mb-1">{{ slot.start_time.substring(0, 5) }}</span>
                  <div class="w-px h-4 bg-slate-100 dark:bg-slate-800 my-1"></div>
                  <span class="text-[0.65rem] font-bold text-slate-400 leading-none">{{ slot.end_time.substring(0, 5) }}</span>
                  <span class="mt-3 px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[0.5rem] font-black text-slate-400 uppercase tracking-widest">S{{ slot.slot_index + 1 }}</span>
               </div>
            </td>

            <!-- Cells -->
            <td 
              v-for="day in days" 
              :key="day" 
              class="border-b border-slate-100 dark:border-slate-800 dark:border-slate-800 p-3 h-32 relative group-hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 transition-all overflow-hidden"
            >
                <div v-if="getSessionsFor(day, slot.id).length > 0" class="flex flex-col gap-2 h-full">
                   <div 
                      v-for="(session, sIdx) in getSessionsFor(day, slot.id)" 
                      :key="session.id"
                      class="staggered-entrance flex-1 bg-white dark:bg-slate-900/60 backdrop-blur-xl border border-white/40 rounded-2xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.15)] hover:border-indigo-300 transition-all transform hover:-translate-y-1 group/card cursor-pointer flex flex-col justify-between overflow-hidden relative"
                      :style="{ animationDelay: `${(sIdx + slot.slot_index) * 0.05}s` }"
                   >
                        <!-- Type Indicator Background -->
                        <div class="absolute -right-4 -bottom-4 w-16 h-16 opacity-5 rotate-12 transition-transform group-hover/card:scale-110">
                             <svg v-if="session.type === 'lecture'" xmlns="http://www.w3.org/2000/svg" class="w-full h-full" viewBox="0 0 24 24" fill="currentColor"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3.5A1.5 1.5 0 0 0 18.5 2h-12A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M6.5 17h13.5v2.5a1 1 0 0 1-1 1H6.5a2.5 2.5 0 0 1 0-5z"/></svg>
                             <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-full h-full" viewBox="0 0 24 24" fill="currentColor"><path d="M22 19V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2zM7 16l-4-4 4-4m10 8l4-4-4-4m-6 10l2-12"/></svg>
                        </div>

                        <div>
                            <div class="flex items-center justify-between gap-2 mb-2">
                                <span class="text-[0.6rem] font-black uppercase tracking-widest" :class="session.type === 'lecture' ? 'text-emerald-500' : 'text-indigo-500'">{{ session.type }}</span>
                                <div class="w-2 h-2 rounded-full" :class="session.type === 'lecture' ? 'bg-emerald-400' : 'bg-indigo-400'"></div>
                            </div>
                            <h4 class="text-sm font-black text-slate-800 dark:text-white dark:text-white tracking-tight leading-tight line-clamp-2">
                                {{ session.course?.name }} 
                                <span class="text-slate-300 font-bold ml-1">{{ session.course?.code }}</span>
                            </h4>
                        </div>

                        <div class="mt-3 flex items-center justify-between border-t border-slate-50 pt-3">
                             <div class="flex items-center gap-1.5 min-w-0">
                                <div class="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[0.6rem] font-black text-slate-400 shrink-0">
                                    {{ session.teacher?.full_name.substring(0, 1) }}
                                </div>
                                <span class="text-[0.65rem] font-bold text-slate-500 dark:text-slate-400 dark:text-slate-400 truncate">{{ session.teacher?.full_name }}</span>
                             </div>
                             <span class="px-2 py-0.5 bg-indigo-50 dark:bg-slate-800 text-indigo-600 rounded text-[0.6rem] font-black uppercase tracking-tight border border-indigo-100 shrink-0">
                                 {{ session.room?.code }}
                             </span>
                        </div>
                   </div>
                </div>
                <!-- Drop Hover Effect Placeholder -->
                <div v-else class="absolute inset-4 border-2 border-dashed border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { definePageMeta, useSupabaseClient, navigateTo, useRoute } from '#imports'
import { useTimetableStore } from '~~/app/stores/timetable'
import type { Timeslot } from '~~/types'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const route = useRoute()
const scheduleId = computed(() => route.query.id as string || '')
const timetableStore = useTimetableStore()
const supabase = useSupabaseClient()

const searchQuery = ref('')
const viewPerspective = ref<'all' | 'teacher' | 'room' | 'group'>('all')
const selectionId = ref('')
const selectionList = ref<any[]>([])

const days = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday']
const timeslots = ref<Timeslot[]>([])

onMounted(async () => {
  if (scheduleId.value) {
    await timetableStore.fetchSchedule(scheduleId.value)
  }
  const { data } = await supabase.from('timeslots').select('*').order('day').order('slot_index')
  const timeslotData = data as Timeslot[] | null
  
  // We only need the unique slot_indices for the rows, assuming same for all days
  const uniqueSlots: Timeslot[] = []
  const seen = new Set<number>()
  
  if (timeslotData) {
    for (const s of timeslotData) {
       if (!seen.has(s.slot_index)) {
          uniqueSlots.push(s)
          seen.add(s.slot_index)
       }
    }
  }
  timeslots.value = uniqueSlots.sort((a, b) => a.slot_index - b.slot_index)
})

watch(viewPerspective, async (newVal) => {
  selectionId.value = ''
  if (newVal === 'all') {
    selectionList.value = []
  } else {
    const table = newVal === 'group' ? 'groups' : (newVal === 'teacher' ? 'teachers' : 'rooms')
    const { data } = await (supabase.from(table) as any).select('*').order(newVal === 'teacher' ? 'full_name' : 'code')
    selectionList.value = data || []
  }
})

const getSessionsFor = (day: string, slotId: string) => {
    let list = timetableStore.sessions.filter(s => s.timeslot?.day === day && s.timeslot?.slot_index === timeslots.value.find(t => t.id === slotId)?.slot_index)
    
    if (viewPerspective.value === 'teacher' && selectionId.value) {
        list = list.filter(s => s.teacher_id === selectionId.value)
    } else if (viewPerspective.value === 'room' && selectionId.value) {
        list = list.filter(s => s.room_id === selectionId.value)
    } else if (viewPerspective.value === 'group' && selectionId.value) {
        list = list.filter(s => s.group_id === selectionId.value)
    }

    if (searchQuery.value) {
        const q = searchQuery.value.toLowerCase()
        list = list.filter(s => 
            s.course?.name.toLowerCase().includes(q) || 
            s.course?.code.toLowerCase().includes(q) || 
            s.teacher?.full_name.toLowerCase().includes(q)
        )
    }
    return list
}

const selectedItemName = computed(() => {
    if (!selectionId.value) return ''
    const item = selectionList.value.find(i => i.id === selectionId.value)
    return item ? (item.name || item.full_name || item.code) : ''
})

</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

td, th {
    padding: 0;
}

table {
    border-collapse: separate;
}

/* Ensure sticky elements work with background colors */
.sticky {
  background-clip: padding-box;
}

/* Custom group hover effect for table rows */
tr:hover td.sticky {
    background-color: #f8fafc;
}

@keyframes slideUpFade {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}

.staggered-entrance {
  animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}
</style>
