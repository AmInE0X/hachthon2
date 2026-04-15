<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] dark:bg-slate-950 min-h-screen">
    <!-- Top Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Faculty Roster</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-400 mt-1">Manage professor workloads, departmental assignments, and constraints.</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="navigateTo('/data')" class="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none gap-2 px-6 shadow-md rounded-lg font-bold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Manage Faculty
        </button>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="flex flex-wrap gap-4 items-center">
      <!-- Search -->
      <div class="relative flex-1 max-w-sm">
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search professors by name..." 
          class="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white"
        >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </div>

      <!-- Department Filter -->
      <select v-model="selectedDept" class="px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 rounded-xl font-bold text-slate-900 dark:text-white text-sm focus:ring-4 focus:ring-indigo-50 outline-none">
        <option value="">All Departments</option>
        <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
      </select>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-40">
        <span class="loading loading-spinner loading-lg text-indigo-600 mb-4"></span>
        <p class="font-bold text-slate-400 uppercase tracking-widest text-xs">Synchronizing Faculty Directory...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="filteredTeachers.length === 0" class="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16 opacity-10 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
        <p class="font-bold uppercase tracking-widest text-sm">No faculty members matched your criteria</p>
    </div>

    <!-- Faculty Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="teacher in filteredTeachers" :key="teacher.id" class="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 dark:border-slate-700 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all overflow-hidden flex flex-col">
        <div class="p-6 flex-1">
          <!-- Card Header -->
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600 font-black text-xl shadow-inner group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                {{ getInitials(teacher.full_name) }}
              </div>
              <div>
                <h2 class="text-lg font-black text-slate-800 dark:text-white dark:text-white tracking-tight leading-tight">{{ teacher.full_name }}</h2>
                <div class="flex items-center gap-1.5 mt-1">
                   <div class="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                   <p class="text-[0.65rem] font-black text-slate-400 uppercase tracking-wider">{{ teacher.departments?.name || 'Unassigned' }}</p>
                </div>
              </div>
            </div>
            <button class="p-2 text-slate-300 hover:text-indigo-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
            </button>
          </div>

          <!-- Workload Stats -->
          <div class="space-y-4 mb-6">
            <div class="flex justify-between items-end">
              <div>
                <p class="text-[0.6rem] font-black text-slate-400 uppercase tracking-wider mb-1">Assigned Workload</p>
                <div class="flex items-baseline gap-1">
                  <span class="text-xl font-black" :class="getLoadColor(teacher)">{{ calculateHours(teacher) }}h</span>
                  <span class="text-[0.6rem] font-bold text-slate-400 tracking-wider">/ {{ teacher.max_hours_per_week }}h limit</span>
                </div>
              </div>
              <span v-if="calculateHours(teacher) > teacher.max_hours_per_week" class="text-[0.55rem] font-black bg-red-50 dark:bg-slate-800 text-red-600 px-2 py-0.5 rounded uppercase tracking-widest border border-red-100 animate-pulse">OVERLOAD</span>
              <span v-else class="text-[0.55rem] font-black bg-emerald-50 dark:bg-slate-800 text-emerald-600 px-2 py-0.5 rounded uppercase tracking-widest border border-emerald-100">HEALTHY</span>
            </div>
            <div class="h-2 w-full bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-full overflow-hidden shadow-inner">
               <div 
                 class="h-full transition-all duration-1000" 
                 :class="getLoadBg(teacher)"
                 :style="{ width: `${Math.min((calculateHours(teacher) / teacher.max_hours_per_week) * 100, 100)}%` }"
               ></div>
            </div>
          </div>

          <!-- Unavailability Tags -->
          <div>
            <h3 class="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              Unavailable Rules
            </h3>
            <div v-if="getUnavailableSlots(teacher.id).length > 0" class="flex gap-2 flex-wrap">
              <span 
                v-for="rule in getUnavailableSlots(teacher.id)" 
                :key="rule.id" 
                class="px-2 py-1 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 text-slate-500 dark:text-slate-400 dark:text-slate-400 rounded text-[0.6rem] font-black uppercase tracking-wider"
              >
                {{ rule.day.substring(0,3) }} (Slot {{ rule.slot_index + 1 }})
              </span>
            </div>
            <div v-else class="text-[0.65rem] text-slate-400 font-bold italic">No active constraints applied.</div>
          </div>

          <!-- Assigned Subjects -->
          <div class="mt-6 pt-6 border-t border-slate-50">
            <h3 class="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              Assigned Subjects
            </h3>
            <div v-if="getTeacherCourses(teacher.id).length > 0" class="flex gap-2 flex-wrap">
              <span 
                v-for="course in getTeacherCourses(teacher.id)" 
                :key="course.id" 
                class="px-2 py-1 bg-indigo-50 dark:bg-slate-800 border border-indigo-100 text-indigo-600 rounded text-[0.6rem] font-black uppercase tracking-wider"
              >
                {{ course.code }}
              </span>
            </div>
            <div v-else class="text-[0.65rem] text-slate-400 font-bold italic">Unassigned curriculum.</div>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="px-6 py-4 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-800 dark:border-slate-800 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
           <div class="flex gap-4">
              <button @click="openMapping(teacher)" class="text-[0.6rem] font-black text-indigo-600 hover:text-indigo-800 tracking-widest uppercase">Link Subjects</button>
              <button class="text-[0.6rem] font-black text-slate-400 hover:text-slate-600 dark:text-slate-300 dark:text-slate-300 tracking-widest uppercase">View Schedule</button>
           </div>
           <div class="flex gap-2">
              <button class="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 text-slate-400 flex items-center justify-center hover:bg-slate-100 dark:bg-slate-800 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
              <button class="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 text-red-300 flex items-center justify-center hover:bg-red-50 dark:bg-slate-800 hover:text-red-600 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
           </div>
        </div>
      </div>
    </div>

    <!-- Mapping Modal -->
    <UiAppModal v-model="isMappingModalOpen" :title="`Link Subjects: ${targetTeacher?.full_name}`">
       <div class="space-y-6">
          <div class="bg-indigo-50 dark:bg-slate-800 p-4 rounded-xl text-indigo-700">
             <p class="text-[0.65rem] font-bold leading-relaxed">
                Assign subjects to this professor. The system will automatically link them to all student groups enrolled in these courses.
             </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
             <label v-for="course in courses" :key="course.id" class="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl cursor-pointer hover:border-indigo-200 transition-all group">
                <input type="checkbox" :value="course.id" v-model="selectedCourseIds" class="checkbox checkbox-xs checkbox-primary rounded-md border-slate-300" />
                <div class="min-w-0">
                   <p class="text-[0.7rem] font-black text-slate-800 dark:text-white dark:text-white truncate">{{ course.name }}</p>
                   <p class="text-[0.55rem] font-bold text-slate-400 uppercase tracking-widest">{{ course.code }}</p>
                </div>
             </label>
          </div>

          <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 dark:border-slate-800">
             <button @click="saveAssignments" :disabled="subSaving" class="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl text-xs uppercase tracking-widest transition-all">
                {{ subSaving ? 'Synchronizing...' : 'Save Assignments' }}
             </button>
             <button @click="isMappingModalOpen = false" class="px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 dark:text-slate-300 font-black rounded-xl text-xs uppercase tracking-widest transition-all">
                Cancel
             </button>
          </div>
       </div>
    </UiAppModal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { definePageMeta, useSupabaseClient, navigateTo } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const supabase = useSupabaseClient()
const loading = ref(true)
const teachers = ref<any[]>([])
const departments = ref<any[]>([])
const unavailability = ref<any[]>([])
const sessionCounts = ref<Record<string, number>>({})
const courses = ref<any[]>([])
const allAssignments = ref<any[]>([])
const isMappingModalOpen = ref(false)
const targetTeacher = ref<any>(null)
const selectedCourseIds = ref<string[]>([])
const subSaving = ref(false)

// Filter State
const searchQuery = ref('')
const selectedDept = ref('')

async function fetchData() {
  loading.value = true
  try {
    // 1. Get Latest Schedule Context First
    const { data } = await supabase
      .from('schedules')
      .select('id')
      .order('generated_at', { ascending: false })
      .limit(1)
      .single()
    
    const latestSched = data as { id: string } | null

    const [tRes, dRes, uRes, sRes, cRes, aRes] = await Promise.all([
      (supabase.from('teachers') as any).select('*, departments(name)').order('full_name'),
      (supabase.from('departments') as any).select('*').order('name'),
      (supabase.from('teacher_unavailability') as any).select('*'),
      latestSched 
        ? (supabase.from('sessions') as any).select('teacher_id').eq('schedule_id', latestSched.id)
        : Promise.resolve({ data: [] }),
      (supabase.from('courses') as any).select('*').order('name'),
      (supabase.from('course_teacher_assignments') as any).select('*')
    ])

    if (tRes.data) teachers.value = tRes.data
    if (dRes.data) departments.value = dRes.data
    if (uRes.data) unavailability.value = uRes.data
    if (cRes.data) courses.value = cRes.data
    if (aRes.data) allAssignments.value = aRes.data

    // Group sessions by teacher for load calculation
    if (sRes.data) {
      const counts: Record<string, number> = {}
      sRes.data.forEach((s: any) => {
        if (!s.teacher_id) return
        counts[s.teacher_id] = (counts[s.teacher_id] || 0) + 1
      })
      sessionCounts.value = counts
    }
  } catch (e) {
    console.error('Fetch error:', e)
  } finally {
    loading.value = false
  }
}

const filteredTeachers = computed(() => {
  return teachers.value.filter(t => {
    const matchesSearch = !searchQuery.value || t.full_name.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesDept = !selectedDept.value || t.department_id === selectedDept.value
    return matchesSearch && matchesDept
  })
})

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
}

const calculateHours = (teacher: any) => {
  const count = sessionCounts.value[teacher.id] || 0
  return count * 1.5 // 1.5h per slot
}

const getLoadColor = (teacher: any) => {
  const hours = calculateHours(teacher)
  if (hours > teacher.max_hours_per_week) return 'text-red-600'
  if (hours > teacher.max_hours_per_week * 0.8) return 'text-amber-600'
  return 'text-indigo-600'
}

const getLoadBg = (teacher: any) => {
  const hours = calculateHours(teacher)
  if (hours > teacher.max_hours_per_week) return 'bg-red-50 dark:bg-slate-8000 shadow-[0_0_10px_rgba(239,68,68,0.5)]'
  if (hours > teacher.max_hours_per_week * 0.8) return 'bg-amber-400'
  return 'bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.3)]'
}

const getUnavailableSlots = (teacherId: string) => {
  return unavailability.value.filter(u => u.teacher_id === teacherId)
}

const getTeacherCourses = (teacherId: string) => {
  const teacherAsgn = allAssignments.value.filter(a => a.teacher_id === teacherId)
  const courseIds = [...new Set(teacherAsgn.map(a => a.course_id))]
  return courses.value.filter(c => courseIds.includes(c.id))
}

function openMapping(teacher: any) {
  targetTeacher.value = teacher
  // Pre-load existing assignments
  selectedCourseIds.value = allAssignments.value
    .filter(a => a.teacher_id === teacher.id)
    .map(a => a.course_id)
  isMappingModalOpen.value = true
}

async function saveAssignments() {
  if (!targetTeacher.value) return
  subSaving.value = true
  try {
    // 1. Delete old assignments for this teacher
    await (supabase.from('course_teacher_assignments') as any)
      .delete()
      .eq('teacher_id', targetTeacher.value.id)

    // 2. Fetch groups for new assignments (to honor level constraints)
    if (selectedCourseIds.value.length > 0) {
      const selectedCourses = courses.value.filter(c => selectedCourseIds.value.includes(c.id))
      const levelIds = [...new Set(selectedCourses.map(c => c.level_id))]
      
      const { data: targetGroups } = await (supabase.from('groups') as any)
        .select('id, level_id')
        .in('level_id', levelIds)
      
      if (targetGroups && targetGroups.length > 0) {
        const assignmentsToInsert = []
        for (const courseId of selectedCourseIds.value) {
          const course = selectedCourses.find(c => c.id === courseId)
          const groupsAtLevel = targetGroups.filter(g => g.level_id === course.level_id)
          for (const group of groupsAtLevel) {
            assignmentsToInsert.push({
              teacher_id: targetTeacher.value.id,
              course_id: courseId,
              group_id: group.id
            })
          }
        }
        if (assignmentsToInsert.length > 0) {
          await (supabase.from('course_teacher_assignments') as any).insert(assignmentsToInsert)
        }
      }
    }
    
    // 3. Refresh local state
    const { data: freshA } = await (supabase.from('course_teacher_assignments') as any).select('*')
    if (freshA) allAssignments.value = freshA
    
    isMappingModalOpen.value = false
    alert('Academic assignments updated.')
  } catch (err) {
    console.error('Mapping Error:', err)
  } finally {
    subSaving.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
/* Optional micro-animations for progress bars and hover effects */
</style>
