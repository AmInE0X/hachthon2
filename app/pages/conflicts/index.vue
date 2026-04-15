<template>
  <div class="min-h-screen bg-[#f8fafc] dark:bg-slate-950 dark:bg-slate-950 text-slate-800 dark:text-white dark:text-white font-sans pb-12">
    <header class="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 dark:border-slate-700 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <div class="flex items-center gap-4">
        <button @click="navigateTo('/timetable/view?id=' + scheduleId)" class="p-2 hover:bg-slate-100 dark:bg-slate-800 rounded-xl transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <div class="relative w-96">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input v-model="searchQuery" type="text" placeholder="Search conflicts or sessions..." class="w-full bg-slate-100 dark:bg-slate-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
        </div>
      </div>
      <div class="flex items-center gap-4 text-slate-500 dark:text-slate-400 dark:text-slate-400">
        <div class="flex flex-col items-end mr-2">
            <span class="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">Active Schedule</span>
            <span class="text-xs font-bold text-slate-800 dark:text-white dark:text-white">{{ timetableStore.currentSchedule?.name || 'Selection Required' }}</span>
        </div>
        <div class="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-xs">
          AD
        </div>
      </div>
    </header>

    <div class="max-w-[1100px] mx-auto p-6 lg:p-8 flex flex-col gap-6">
      
      <!-- Statistics Summary -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-red-50/50 rounded-xl p-5 flex items-center gap-4 border border-red-100 border-l-4 border-l-red-600 shadow-sm relative overflow-hidden">
          <div class="bg-red-600 text-white rounded-full p-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div>
            <div class="text-3xl font-black text-red-700 tracking-tight">{{ errorCount }}</div>
            <div class="text-[0.65rem] font-black text-red-900/50 uppercase tracking-widest">Critical Errors</div>
          </div>
        </div>
        
        <div class="bg-amber-50/50 rounded-xl p-5 flex items-center gap-4 border border-amber-100 border-l-4 border-l-amber-500 shadow-sm">
          <div class="bg-amber-500 text-white rounded-lg p-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div>
            <div class="text-3xl font-black text-amber-700 tracking-tight">{{ warningCount }}</div>
            <div class="text-[0.65rem] font-black text-amber-900/50 uppercase tracking-widest">Soft Warnings</div>
          </div>
        </div>
        
        <div class="bg-emerald-50/50 rounded-xl p-5 flex items-center gap-4 border border-emerald-100 border-l-4 border-l-emerald-500 shadow-sm">
          <div class="bg-emerald-50 dark:bg-slate-8000 text-white rounded-full p-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
          </div>
          <div>
            <div class="text-3xl font-black text-emerald-700 tracking-tight">{{ resolvedCount }}</div>
            <div class="text-[0.65rem] font-black text-emerald-900/50 uppercase tracking-widest">Resolved Today</div>
          </div>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 dark:border-slate-700 pb-2 mt-2">
        <div class="flex gap-8 text-sm font-bold">
          <button 
            v-for="tab in ['all', 'error', 'warning', 'resolved']" 
            :key="tab"
            @click="activeTab = tab"
            class="pb-2 transition-all"
            :class="activeTab === tab ? 'text-indigo-600 border-b-2 border-indigo-600 -mb-[9px]' : 'text-slate-400 hover:text-slate-600 dark:text-slate-300 dark:text-slate-300'"
          >
            {{ tab.charAt(0).toUpperCase() + tab.slice(1) }}
          </button>
        </div>
        <div class="text-[0.65rem] font-black text-slate-400 tracking-[0.2em]">
          TOTAL DISCOVERIES: {{ conflictStore.conflicts.length }}
        </div>
      </div>

      <!-- Main Conflict Feed -->
      <div class="space-y-6 mt-2 min-h-[400px]">
        <div v-if="loading" class="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm">
            <span class="loading loading-ring loading-lg text-indigo-600 mb-4"></span>
            <p class="font-bold text-slate-400 uppercase tracking-widest text-xs">Parsing Scheduling Neural Network...</p>
        </div>

        <div v-else-if="filteredConflicts.length === 0" class="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16 opacity-10 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p class="font-bold uppercase tracking-widest text-sm">System Healthy. No Conflicts found.</p>
        </div>

        <div v-for="conflict in filteredConflicts" :key="conflict.id" class="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex p-6 relative overflow-hidden group">
          <div class="absolute left-0 top-0 w-1.5 h-full transition-all" :class="conflict.severity === 'error' ? 'bg-red-600' : 'bg-amber-500'"></div>
          
          <div class="w-12 shrink-0 pt-1 flex justify-center">
            <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm" :class="conflict.severity === 'error' ? 'bg-red-600 text-white' : 'bg-amber-500 text-white'">
              {{ conflict.severity === 'error' ? '!' : '?' }}
            </div>
          </div>
          
          <div class="flex-grow">
            <div class="flex items-center gap-3 mb-1">
              <span class="text-[0.65rem] font-black px-2 py-0.5 rounded tracking-wider uppercase" :class="conflict.severity === 'error' ? 'bg-red-50 dark:bg-slate-800 text-red-600' : 'bg-amber-50 text-amber-600'">
                {{ conflict.severity }}
              </span>
              <span class="text-[0.6rem] font-black tracking-widest text-slate-400 opacity-60">#{{ conflict.conflict_code }}</span>
            </div>
            <h2 class="text-xl font-black text-slate-800 dark:text-white dark:text-white mb-2 truncate max-w-[500px]">{{ conflict.description }}</h2>
            
            <p class="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-400 mb-6 font-medium leading-relaxed">
              Detection reveals an internal scheduling overlap affecting the following entities.
            </p>
            
            <!-- Involved Sessions -->
            <div class="flex flex-wrap gap-4 mb-2">
              <div v-for="sid in conflict.session_ids" :key="sid" class="flex items-center gap-3 border border-slate-100 dark:border-slate-800 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 rounded-xl py-3 px-4 min-w-[280px] shadow-sm">
                <div class="bg-indigo-100 text-indigo-600 p-2 rounded-lg font-black text-xs">{{ sid.substring(0, 2).toUpperCase() }}</div>
                <div>
                   <div class="text-[0.65rem] font-black text-indigo-600 tracking-wider mb-0.5 uppercase">{{ getSession(sid)?.course?.code }}: {{ getSession(sid)?.course?.name }}</div>
                   <div class="text-[0.65rem] text-slate-500 dark:text-slate-400 dark:text-slate-400 font-bold uppercase tracking-widest">
                      {{ getSession(sid)?.teacher?.full_name }} • {{ getSession(sid)?.timeslot?.day }} {{ getSession(sid)?.timeslot?.start_time?.substring(0, 5) }}
                   </div>
                </div>
              </div>
            </div>

            <!-- AI Suggestion Panel (Visible when triggered or for the first one for demo) -->
            <div v-if="aiSolutions[conflict.id]" class="mt-8 border border-indigo-100 bg-indigo-50/40 rounded-2xl p-6 relative animate-in fade-in slide-in-from-top-4 duration-500">
              <h3 class="text-[0.65rem] font-black text-indigo-600 tracking-widest mb-4 flex items-center gap-2 uppercase">
                <span class="text-lg">✨</span> Neural Compute Fix Suggestions
              </h3>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div v-for="(sol, idx) in aiSolutions[conflict.id]" :key="idx" class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div class="flex justify-between items-center mb-3">
                      <span class="text-emerald-700 bg-emerald-50 dark:bg-slate-800 text-[10px] font-black px-2 py-1 rounded tracking-widest uppercase">{{ idx === 0 ? 'Optimal' : 'Alternative' }}</span>
                      <span class="text-slate-400 text-[0.65rem] font-black uppercase tracking-widest">{{ sol.confidence }}% Fit</span>
                    </div>
                    <h4 class="font-black text-sm text-slate-800 dark:text-white dark:text-white mb-1 uppercase">{{ sol.title }}</h4>
                    <p class="text-xs text-slate-500 dark:text-slate-400 dark:text-slate-400 leading-relaxed font-medium">{{ sol.description }}</p>
                  </div>
                  <button @click="applySolution(conflict.id, sol)" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-2.5 text-[0.7rem] font-black mt-5 transition shadow-indigo-100 shadow-lg tracking-widest uppercase">
                    Apply Fix
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div class="w-48 shrink-0 flex flex-col gap-2 pt-2 ml-4">
            <button 
              @click="getAiFix(conflict)"
              :disabled="loadingAi === conflict.id"
              class="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3 px-4 text-xs font-black flex items-center justify-center gap-2 shadow-xl shadow-indigo-100 transition active:scale-95 disabled:opacity-50"
            >
              <svg v-if="loadingAi === conflict.id" class="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" /></svg>
              {{ loadingAi === conflict.id ? 'SYNCING...' : 'AI SUGGEST FIX' }}
            </button>
            <button @click="navigateTo('/timetable/view?id=' + scheduleId)" class="w-full bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 hover:bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 dark:text-slate-300 rounded-xl py-3 px-4 text-xs font-black transition tracking-widest uppercase text-[0.65rem]">
              View in Grid
            </button>
            <button @click="resolveManually(conflict.id)" class="w-full bg-transparent text-slate-400 hover:text-slate-600 dark:text-slate-300 dark:text-slate-300 py-2 text-[0.6rem] font-black tracking-widest uppercase mt-auto">
               Mark as resolved
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, navigateTo, useSupabaseClient } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const route = useRoute()
const scheduleId = computed(() => route.query.id as string)

const supabase = useSupabaseClient()
const conflictStore = useConflictsStore()
const timetableStore = useTimetableStore()

const loading = ref(true)
const loadingAi = ref<string | null>(null)
const activeTab = ref('all')
const searchQuery = ref('')
const aiSolutions = ref<Record<string, any[]>>({})

const channel = ref<any>(null)

async function setupRealtime() {
  if (!scheduleId.value) return
  channel.value = supabase.channel('conflicts-sync')
    .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'conflicts',
        filter: `schedule_id=eq.${scheduleId.value}`
    }, () => conflictStore.fetchConflicts(scheduleId.value!))
    .subscribe()
}

onMounted(async () => {
  if (!scheduleId.value) return
  loading.value = true
  await Promise.all([
    conflictStore.fetchConflicts(scheduleId.value),
    timetableStore.fetchSchedule(scheduleId.value)
  ])
  loading.value = false
  setupRealtime()
})

onUnmounted(() => {
  if (channel.value) {
    supabase.removeChannel(channel.value)
  }
})

const errorCount = computed(() => conflictStore.conflicts.filter(c => c.severity === 'error' && !c.resolved).length)
const warningCount = computed(() => conflictStore.conflicts.filter(c => c.severity === 'warning' && !c.resolved).length)
const resolvedCount = computed(() => conflictStore.conflicts.filter(c => c.resolved).length)

const filteredConflicts = computed(() => {
  return conflictStore.conflicts.filter(c => {
    // Tab Filter
    if (activeTab.value === 'error' && (c.severity !== 'error' || c.resolved)) return false
    if (activeTab.value === 'warning' && (c.severity !== 'warning' || c.resolved)) return false
    if (activeTab.value === 'resolved' && !c.resolved) return false
    if (activeTab.value === 'all' && c.resolved) return false

    // Search Filter
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      return c.description.toLowerCase().includes(q) || 
             c.conflict_code.toLowerCase().includes(q)
    }

    return true
  })
})

function getSession(id: string) {
  return timetableStore.sessions.find(s => s.id === id)
}

async function getAiFix(conflict: any) {
  loadingAi.value = conflict.id
  
  try {
    const affectedSessions = conflict.session_ids.map((id: string) => {
      const s = getSession(id)
      return { id, course: s?.course?.name, teacher: s?.teacher?.full_name }
    })

    const solutions: any = await $fetch('/api/schedule/ai-suggest', {
      method: 'POST',
      body: {
        scheduleId: scheduleId.value,
        conflictDescription: conflict.description,
        affectedSessions
      }
    })
    
    aiSolutions.value[conflict.id] = solutions
  } catch (err) {
    console.error('AI Fix error:', err)
  } finally {
    loadingAi.value = null
  }
}

async function resolveManually(id: string) {
  await conflictStore.resolveConflict(id)
}

async function applySolution(conflictId: string, solution: any) {
  const sessionId = solution.sessionId
  const newRoomId = solution.newRoomId
  const newTimeslotId = solution.newTimeslotId

  try {
    // 1. Update the session in database
    const { error: sessError } = await (supabase.from('sessions') as any)
      .update({ room_id: newRoomId, timeslot_id: newTimeslotId })
      .eq('id', sessionId)
    
    if (sessError) throw sessError

    // 2. Resolve the conflict
    await conflictStore.resolveConflict(conflictId)
    
    // 3. Cleanup local state
    delete aiSolutions.value[conflictId]
    
    // 4. Refresh timetable store to reflect the move
    await timetableStore.fetchSchedule(scheduleId.value)
    
  } catch (err: any) {
    alert(`Resolution failed: ${err.message}`)
  }
}
</script>

<style scoped>
/* Scoped styles for extra animations */
.animate-in {
  animation: fadeIn 0.4s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>