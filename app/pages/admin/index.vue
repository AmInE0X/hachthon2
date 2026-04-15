<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] dark:bg-slate-950 min-h-screen">
    <!-- Breadcrumb & Top Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div class="text-xs font-medium text-slate-400 flex items-center gap-2 mb-2">
          <span>Engine</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
          <span class="text-indigo-600">Dashboard</span>
        </div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase font-heading">System Overview</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-400 mt-1 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full animate-pulse" :class="latestSchedule?.status === 'published' ? 'bg-green-500' : 'bg-amber-500'"></span>
          Status: <span class="font-semibold text-slate-700 dark:text-slate-200 dark:text-slate-200 capitalize">{{ latestSchedule?.status || 'No Schedule' }}</span> • Academic Term 2024/25
        </p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none gap-2 px-6 shadow-md" @click="navigateTo('/timetable')">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          Generate Schedule
        </button>
      </div>
    </div>

    <!-- Top Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </div>
        <div>
          <p class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Total Rooms</p>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-bold text-slate-800 dark:text-white dark:text-white tracking-tight">{{ stats.rooms }}</span>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 14c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>
        </div>
        <div>
          <p class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Active Teachers</p>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-bold text-slate-800 dark:text-white dark:text-white tracking-tight">{{ stats.teachers }}</span>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 dark:text-slate-300">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        </div>
        <div>
          <p class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Courses Loaded</p>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-bold text-slate-800 dark:text-white dark:text-white tracking-tight">{{ stats.courses }}</span>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border-l-4 border-l-emerald-400 border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-full bg-emerald-50 dark:bg-slate-800 flex items-center justify-center text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <div>
          <p class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Last Generation</p>
          <div class="mt-1">
            <span class="text-xl font-bold text-emerald-600 tracking-tight block leading-tight">{{ latestSchedule ? 'Success' : 'Ready' }}</span>
            <span class="text-[0.65rem] text-slate-400 font-medium italic">{{ scheduleAge }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Analytics Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <!-- Room Occupancy Chart -->
      <div class="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 p-8 min-h-[400px]">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h3 class="text-xl font-bold text-slate-800 dark:text-white dark:text-white">Room Occupancy</h3>
            <p class="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Average weekly utilization by slot</p>
          </div>
          <div class="flex items-center gap-4 text-[0.65rem] font-bold tracking-widest text-slate-500 dark:text-slate-400 dark:text-slate-400">
             <div class="flex items-center gap-1.5 font-black uppercase"><span class="w-2.5 h-2.5 rounded-full bg-indigo-600"></span> Utilization</div>
          </div>
        </div>

        <div v-if="loading" class="flex justify-center py-20">
           <span class="loading loading-ring loading-lg text-indigo-600"></span>
        </div>
        <div v-else class="space-y-8">
          <div v-for="room in topRooms" :key="room.id" class="space-y-2">
            <div class="flex justify-between items-center text-xs font-bold uppercase tracking-tight">
              <span class="text-slate-600 dark:text-slate-300 dark:text-slate-300 font-black tracking-widest">{{ room.code }} <span class="text-slate-300 font-normal ml-2">({{ room.type }})</span></span>
              <span class="font-black" :class="room.occupancy > 90 ? 'text-red-500' : 'text-slate-400'">{{ room.occupancy }}%</span>
            </div>
            <div class="h-3 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                class="h-full rounded-full transition-all duration-1000" 
                :class="room.occupancy > 90 ? 'bg-red-50 dark:bg-slate-8000 shadow-lg shadow-red-100' : 'bg-indigo-600'"
                :style="{ width: room.occupancy + '%' }"
              ></div>
            </div>
          </div>
          <div v-if="topRooms.length === 0" class="text-center py-12 text-slate-400 font-bold uppercase text-xs tracking-widest">
            No session data available for occupancy calculation
          </div>
        </div>

        <button @click="navigateTo('/admin/buildings')" class="w-full py-4 mt-8 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-2xl text-[0.65rem] font-black uppercase text-indigo-600 tracking-[0.1em] hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 transition-colors">
          Manage Infrastructure
        </button>
      </div>

      <!-- Teacher Workload Analytics -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 p-8 min-h-[400px]">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h3 class="text-xl font-bold text-slate-800 dark:text-white dark:text-white">Teacher Workload</h3>
            <p class="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Session load vs. Weekly capacity</p>
          </div>
        </div>

        <div v-if="loading" class="flex justify-center py-20">
           <span class="loading loading-ring loading-lg text-indigo-600"></span>
        </div>
        <div v-else class="space-y-6">
          <div v-for="teacher in teacherWorkloads" :key="teacher.id" class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[0.6rem] font-black text-slate-400 shrink-0">
                {{ teacher.initials }}
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex justify-between items-center mb-1.5">
                <span class="text-xs font-black text-slate-700 dark:text-slate-200 dark:text-slate-200 truncate pr-2">{{ teacher.name }}</span>
                <span class="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest">{{ teacher.hours }}h / {{ teacher.max }}h</span>
              </div>
              <div class="h-1.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                    class="h-full rounded-full transition-all duration-1000"
                    :class="teacher.load > 90 ? 'bg-amber-500' : 'bg-emerald-50 dark:bg-slate-8000'"
                    :style="{ width: Math.min(teacher.load, 100) + '%' }"
                ></div>
              </div>
            </div>
          </div>
          <div v-if="teacherWorkloads.length === 0" class="text-center py-12 text-slate-400 font-bold uppercase text-xs tracking-widest">
            No workload data calculated
          </div>
        </div>

        <button @click="navigateTo('/admin/teachers')" class="w-full py-4 mt-8 bg-slate-900 border border-slate-800 rounded-2xl text-[0.65rem] font-black uppercase text-white tracking-[0.1em] hover:bg-slate-800 transition-colors">
          Optimize Faculty Load
        </button>
      </div>

      <!-- Conflict Summary -->
      <div class="lg:col-span-1 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 p-8 flex flex-col items-center min-h-[400px]">
        <h3 class="text-xl font-bold text-slate-800 dark:text-white dark:text-white self-start">Conflict Audit</h3>
        
        <div class="relative w-48 h-48 my-8 flex items-center justify-center">
          <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" stroke-width="2.5" />
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
              fill="none" stroke="#ef4444" stroke-width="3" 
              :stroke-dasharray="conflictPercents.error + ', 100'" 
            />
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
              fill="none" stroke="#f59e0b" stroke-width="3" 
              :stroke-dasharray="conflictPercents.warning + ', 100'" 
              :stroke-dashoffset="'-' + conflictPercents.error" 
            />
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
              fill="none" stroke="#10b981" stroke-width="3" 
              :stroke-dasharray="(100 - (conflictPercents.error + conflictPercents.warning)) + ', 100'" 
              :stroke-dashoffset="'-' + (conflictPercents.error + conflictPercents.warning)" 
            />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="text-4xl font-black text-slate-800 dark:text-white dark:text-white leading-none">{{ stats.conflicts.all }}</span>
            <span class="text-[0.6rem] font-black text-slate-400 tracking-[0.1em] uppercase mt-1">Issues</span>
          </div>
        </div>

        <div class="w-full space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-red-50 dark:bg-slate-8000"></span>
              <span class="text-[0.65rem] font-black text-slate-500 dark:text-slate-400 dark:text-slate-400 uppercase tracking-widest">Critical Errors</span>
            </div>
            <span class="text-sm font-black text-slate-900 dark:text-white">{{ stats.conflicts.errors }}</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span class="text-[0.65rem] font-black text-slate-500 dark:text-slate-400 dark:text-slate-400 uppercase tracking-widest">Soft Warnings</span>
            </div>
            <span class="text-sm font-black text-slate-900 dark:text-white">{{ stats.conflicts.warnings }}</span>
          </div>
          <div class="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 dark:border-slate-800 pt-4">
            <div class="flex items-center gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-50 dark:bg-slate-8000"></span>
              <span class="text-[0.65rem] font-black text-slate-500 dark:text-slate-400 dark:text-slate-400 uppercase tracking-widest">Resolved</span>
            </div>
            <span class="text-sm font-black text-slate-900 dark:text-white">{{ stats.conflicts.resolved }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Activity -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
      <div class="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 p-8 space-y-8">
        <h3 class="text-xl font-bold text-slate-800 dark:text-white dark:text-white">Recent Pulse</h3>
        <div class="space-y-8 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 before:h-full">
           <div v-for="act in activity" :key="act.id" class="relative flex gap-6 group">
              <div class="w-10 h-10 shrink-0 rounded-full text-white flex items-center justify-center z-10 shadow-lg" :class="act.color">
                 <div v-html="act.icon" class="w-5 h-5"></div>
              </div>
              <div>
                 <p class="text-[0.6rem] font-black text-slate-300 uppercase tracking-widest mb-1 italic">{{ act.time }}</p>
                 <h4 class="text-sm font-black text-slate-800 dark:text-white dark:text-white tracking-tight">{{ act.label }}</h4>
                 <p class="text-[0.7rem] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{{ act.desc }}</p>
              </div>
           </div>
           <div v-if="activity.length === 0" class="text-center py-6 text-slate-300 font-bold uppercase text-[0.6rem] tracking-[0.2em]">
             No recent system events
           </div>
        </div>
      </div>

      <div class="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div class="bg-[#1e293b] rounded-[2rem] p-10 flex flex-col justify-between relative overflow-hidden group border border-slate-700 hover:bg-slate-800 transition-all cursor-pointer" @click="navigateTo('/conflicts')">
          <div class="absolute -right-4 -bottom-4 opacity-10 rotate-12 transition-transform group-hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-48 h-48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div>
            <h3 class="text-3xl font-black text-white italic tracking-tighter mb-2 uppercase">Neural Audit</h3>
            <p class="text-sm text-slate-400 font-bold uppercase tracking-widest">You have {{ stats.conflicts.errors }} critical collisions remaining.</p>
          </div>
          <button class="btn bg-white dark:bg-slate-900 hover:bg-slate-200 text-slate-900 dark:text-white border-none font-black uppercase text-[0.65rem] tracking-[0.2em] px-8 rounded-xl w-fit">Open Panel</button>
        </div>

        <div class="bg-indigo-600 rounded-[2rem] p-10 flex flex-col justify-between relative overflow-hidden group" @click="navigateTo('/ai-assistant')">
           <div class="absolute -right-6 -bottom-6 opacity-10 rotate-12">
              <svg viewBox="0 0 24 24" class="w-56 h-56" fill="white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
           </div>
           <div>
              <h3 class="text-3xl font-black text-white italic tracking-tighter mb-2 uppercase">AI Assistant</h3>
              <p class="text-sm text-indigo-200 font-bold uppercase tracking-widest">Natural language timetable optimization.</p>
           </div>
           <button class="btn bg-white dark:bg-slate-900 text-indigo-600 border-none font-black uppercase text-[0.65rem] tracking-[0.2em] px-8 rounded-xl w-fit">Ask ChronoGrid</button>
        </div>
      </div>
    </div>

    <!-- Power Label Footer -->
    <div class="text-center pb-8 shrink-0">
      <p class="text-[0.6rem] font-black text-slate-300 uppercase tracking-[0.3em]">Powered by ChronoGrid Neural Engine v2.4</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { definePageMeta, navigateTo, useSupabaseClient } from '#imports'
import { formatDistance } from 'date-fns'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

interface ActivityEvent {
  id: string
  color: string
  icon: string
  time: string
  label: string
  desc: string
}

interface RoomOccupancy {
  id: string
  code: string
  type: string
  occupancy: number
}

interface TeacherWorkload {
  id: string
  name: string
  initials: string
  hours: number
  max: number
  load: number
}

const supabase = useSupabaseClient()
const loading = ref(true)
const stats = ref({
  rooms: 0,
  teachers: 0,
  courses: 0,
  conflicts: { all: 0, errors: 0, warnings: 0, resolved: 0 }
})
const latestSchedule = ref<any>(null)
const topRooms = ref<RoomOccupancy[]>([])
const teacherWorkloads = ref<TeacherWorkload[]>([])
const activity = ref<ActivityEvent[]>([])

const scheduleAge = computed(() => {
  if (!latestSchedule.value?.generated_at) return 'System Standby'
  return formatDistance(new Date(latestSchedule.value.generated_at), new Date(), { addSuffix: true })
})

const conflictPercents = computed(() => {
  const total = stats.value.conflicts.all || 1
  return {
    error: (stats.value.conflicts.errors / total) * 100,
    warning: (stats.value.conflicts.warnings / total) * 100
  }
})

async function fetchDashboardData() {
  loading.value = true
  try {
    // 1. Basic Counts
    const [rooms, teachers, courses] = await Promise.all([
      supabase.from('rooms').select('*', { count: 'exact', head: true }),
      supabase.from('teachers').select('*', { count: 'exact', head: true }),
      supabase.from('courses').select('*', { count: 'exact', head: true })
    ])
    
    stats.value.rooms = rooms.count || 0
    stats.value.teachers = teachers.count || 0
    stats.value.courses = courses.count || 0

    // 2. Latest Schedule
    const { data: schedData } = await supabase
      .from('schedules')
      .select('*')
      .order('generated_at', { ascending: false })
      .limit(1)
      .single()
    
    if (schedData) {
      latestSchedule.value = schedData
      
      // 3. Conflicts for this schedule
      const { data: confData } = await supabase
        .from('conflicts')
        .select('severity, resolved')
        .eq('schedule_id', schedData.id)
      
      if (confData) {
        stats.value.conflicts.all = confData.length
        stats.value.conflicts.errors = confData.filter(c => c.severity === 'error').length
        stats.value.conflicts.warnings = confData.filter(c => c.severity === 'warning').length
        stats.value.conflicts.resolved = confData.filter(c => c.resolved).length
      }

      // 4. Room Occupancy
      // Approach: Get all sessions for this schedule, count per room, compare to 30 slots
      const { data: sessData } = await supabase
        .from('sessions')
        .select('room_id, rooms(code, type)')
        .eq('schedule_id', schedData.id)
      
      if (sessData) {
        const roomCounts: Record<string, any> = {}
        sessData.forEach(s => {
          if (!s.room_id) return
          if (!roomCounts[s.room_id]) {
             roomCounts[s.room_id] = { count: 0, code: (s.rooms as any).code, type: (s.rooms as any).type }
          }
          roomCounts[s.room_id].count++
        })

        topRooms.value = Object.entries(roomCounts)
          .map(([id, data]) => ({
             id,
             code: data.code,
             type: data.type,
             occupancy: Math.min(Math.round((data.count / 30) * 100), 100)
          }))
          .sort((a, b) => b.occupancy - a.occupancy)
          .slice(0, 4)
      }
    }

    // 5. Activity Feed (Last 3 events from conflicts or schedules)
    const { data: recentConflicts } = await supabase
        .from('conflicts')
        .select('*, schedules(name)')
        .order('id', { ascending: false }) // Using ID as proxy if generated_at missing, ideally use created_at
        .limit(3)
    
    if (recentConflicts) {
        activity.value = (recentConflicts as any[]).map(c => ({
           id: c.id,
           color: c.severity === 'error' ? 'bg-red-50 dark:bg-slate-8000' : 'bg-orange-400',
           icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>`,
           time: 'Recent',
           label: c.severity === 'error' ? 'Conflict Detected' : 'Warning Flagged',
           desc: c.description || 'System issue identified'
        }))
    }

    // 6. Teacher Workload
    const [teachersRes, sessionsRes] = await Promise.all([
      supabase.from('teachers').select('id, full_name, max_hours_per_week'),
      supabase.from('sessions').select('teacher_id').eq('schedule_id', schedData.id)
    ])

    if (teachersRes.data && sessionsRes.data) {
        const teacherCounts: Record<string, number> = {}
        sessionsRes.data.forEach(s => {
          if (s.teacher_id) teacherCounts[s.teacher_id] = (teacherCounts[s.teacher_id] || 0) + 1
        })

        teacherWorkloads.value = teachersRes.data.map(t => {
          const count = teacherCounts[t.id] || 0
          const hours = count * 1.5
          const max = t.max_hours_per_week || 18
          return {
            id: t.id,
            name: t.full_name,
            initials: t.full_name.split(' ').map((n: any) => n[0]).join('').substring(0, 2).toUpperCase(),
            hours,
            max,
            load: Math.round((hours / max) * 100)
          }
        }).sort((a: any, b: any) => b.load - a.load).slice(0, 5)
    }

  } catch (err) {
    console.error('Dashboard fetch error:', err)
  } finally {
    loading.value = false
  }
}

const channel = ref<any>(null)

async function setupRealtime() {
  channel.value = supabase.channel('dashboard-sync')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'schedules' }, () => fetchDashboardData())
    .on('postgres_changes', { event: '*', schema: 'public', table: 'conflicts' }, () => fetchDashboardData())
    .on('postgres_changes', { event: '*', schema: 'public', table: 'sessions' }, () => fetchDashboardData())
    .subscribe()
}

onMounted(() => {
  fetchDashboardData()
  setupRealtime()
})

onUnmounted(() => {
  if (channel.value) {
    supabase.removeChannel(channel.value)
  }
})
</script>

<style scoped>
.font-heading {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
::-webkit-scrollbar {
  display: none;
}
</style>
