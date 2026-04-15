<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] dark:bg-slate-950 min-h-screen">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div class="text-[0.6rem] font-black text-slate-300 uppercase tracking-[0.3em] mb-2">Curriculum Layer</div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase font-heading">Assignment <span class="text-indigo-600">Matrix</span></h1>
        <p class="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-400 mt-1 font-medium">Link faculty to courses and student groups to fuel the scheduling engine.</p>
      </div>
      <div class="flex items-center gap-4">
        <button 
          v-if="hasChanges"
          @click="saveAllAssignments" 
          :disabled="saving"
          class="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 transition-all scale-up"
        >
           <span v-if="saving" class="loading loading-spinner loading-xs"></span>
           {{ saving ? 'Synchronizing...' : 'Save Matrix Changes' }}
        </button>
        <div v-else-if="saving" class="flex items-center gap-2 bg-indigo-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-indigo-600 font-black text-[0.6rem] uppercase tracking-widest animate-pulse">
           <span class="loading loading-ring loading-xs"></span>
           Auto-Saving Neural Links...
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap gap-4 items-center bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm">
      <div class="flex-1 min-w-[200px]">
        <label class="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest block mb-2 ml-1">Filter by Department</label>
        <select v-model="selectedDept" class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl font-bold text-slate-900 dark:text-white text-sm focus:ring-4 focus:ring-indigo-50 outline-none">
          <option value="">All Departments</option>
          <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
        </select>
      </div>
      <div class="flex-1 min-w-[200px]">
        <label class="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest block mb-2 ml-1">Filter by Level</label>
        <select v-model="selectedLevel" class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl font-bold text-slate-900 dark:text-white text-sm focus:ring-4 focus:ring-indigo-50 outline-none">
          <option value="">All Academic Levels</option>
          <option v-for="l in levels" :key="l.id" :value="l.id">{{ l.name }}</option>
        </select>
      </div>
    </div>

    <!-- The Matrix -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-40">
        <span class="loading loading-spinner loading-lg text-indigo-600 mb-4"></span>
        <p class="font-bold text-slate-400 uppercase tracking-widest text-xs">Fetching Curriculum Nodes...</p>
    </div>

    <div v-else class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm overflow-x-auto min-h-[500px]">
      <table class="w-full border-collapse">
        <thead class="bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 text-slate-400 text-[0.6rem] font-black uppercase tracking-[0.2em]">
          <tr>
            <th class="px-8 py-5 text-left border-none sticky left-0 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 z-20 shadow-[2px_0_5px_rgba(0,0,0,0.02)] min-w-[300px]">Course Identification</th>
            <th v-for="group in filteredGroups" :key="group.id" class="px-6 py-5 text-center border-none min-w-[250px]">
               <span class="block text-slate-800 dark:text-white dark:text-white">{{ group.name }}</span>
               <span class="text-[0.55rem] font-medium text-slate-400 normal-case tracking-normal">Group ID: {{ group.id.substring(0,8) }}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="course in filteredCourses" :key="course.id" class="border-t border-slate-50 hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800/50 transition-all group">
            <td class="px-8 py-6 sticky left-0 bg-white dark:bg-slate-900 group-hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600 font-black text-[0.65rem] shrink-0">
                   {{ course.code }}
                </div>
                <div class="min-w-0">
                   <span class="block font-black text-slate-800 dark:text-white dark:text-white text-sm tracking-tight truncate">{{ course.name }}</span>
                   <div class="flex items-center gap-2 mt-1">
                      <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">{{ getDeptName(course.department_id) }}</span>
                      <span class="w-1 h-1 rounded-full bg-slate-200"></span>
                      <span class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">{{ getLevelName(course.level_id) }}</span>
                   </div>
                </div>
              </div>
            </td>
            <td v-for="group in filteredGroups" :key="group.id" class="px-6 py-6 text-center">
               <div class="relative max-w-[220px] mx-auto">
                 <select 
                   :value="getAssignment(course.id, group.id)"
                   @change="updateAssignment(course.id, group.id, ($event.target as HTMLSelectElement).value)"
                   class="w-full appearance-none bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 dark:text-slate-200 outline-none focus:ring-4 focus:ring-indigo-50 hover:border-indigo-200 transition-all cursor-pointer"
                 >
                   <option value="">Unassigned</option>
                   <option v-for="t in teachers" :key="t.id" :value="t.id">{{ t.full_name }}</option>
                 </select>
                 <div class="absolute right-3 top-3 pointer-events-none text-slate-300">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg>
                 </div>
               </div>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div v-if="filteredCourses.length === 0" class="flex flex-col items-center justify-center py-32 text-slate-300">
         <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16 opacity-10 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
         <p class="font-black uppercase tracking-[0.2em] text-xs">No Course Clusters Found</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { definePageMeta, useSupabaseClient } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const supabase = useSupabaseClient()
const loading = ref(true)
const saving = ref(false)

const teachers = ref<any[]>([])
const courses = ref<any[]>([])
const groups = ref<any[]>([])
const departments = ref<any[]>([])
const levels = ref<any[]>([])
const assignments = ref<any[]>([])
const localAssignments = ref<any[]>([]) // Working copy
const hasChanges = ref(false)

// Filter State
const selectedDept = ref('')
const selectedLevel = ref('')

async function fetchData() {
  loading.value = true
  try {
    const [tRes, cRes, gRes, dRes, lRes, aRes] = await Promise.all([
      (supabase.from('teachers') as any).select('*').order('full_name'),
      (supabase.from('courses') as any).select('*').order('name'),
      (supabase.from('groups') as any).select('*').order('name'),
      (supabase.from('departments') as any).select('*').order('name'),
      (supabase.from('levels') as any).select('*').order('name'),
      (supabase.from('course_teacher_assignments') as any).select('*')
    ])

    if (tRes.data) teachers.value = tRes.data
    if (cRes.data) courses.value = cRes.data
    if (gRes.data) groups.value = gRes.data
    if (dRes.data) departments.value = dRes.data
    if (lRes.data) levels.value = lRes.data
    if (aRes.data) {
       assignments.value = aRes.data
       localAssignments.value = JSON.parse(JSON.stringify(aRes.data))
    }
  } finally {
    loading.value = false
  }
}

const filteredCourses = computed(() => {
  return courses.value.filter(c => {
    const matchesDept = !selectedDept.value || c.department_id === selectedDept.value
    const matchesLevel = !selectedLevel.value || c.level_id === selectedLevel.value
    return matchesDept && matchesLevel
  })
})

const filteredGroups = computed(() => {
  return groups.value.filter(g => {
    const matchesLevel = !selectedLevel.value || g.level_id === selectedLevel.value
    return matchesLevel
  })
})

const getDeptName = (id: string) => departments.value.find(d => d.id === id)?.name || 'N/A'
const getLevelName = (id: string) => levels.value.find(l => l.id === id)?.name || 'N/A'

const getAssignment = (courseId: string, groupId: string) => {
  const found = localAssignments.value.find(a => a.course_id === courseId && a.group_id === groupId)
  return found?.teacher_id || ''
}

function updateAssignment(courseId: string, groupId: string, teacherId: string) {
  hasChanges.value = true
  const existingIdx = localAssignments.value.findIndex(a => a.course_id === courseId && a.group_id === groupId)
  
  if (!teacherId) {
    if (existingIdx > -1) localAssignments.value.splice(existingIdx, 1)
  } else {
    if (existingIdx > -1) {
      localAssignments.value[existingIdx].teacher_id = teacherId
    } else {
      localAssignments.value.push({ course_id: courseId, group_id: groupId, teacher_id: teacherId })
    }
  }
}

async function saveAllAssignments() {
  saving.value = true
  try {
    // 1. Clear existing assignments (or we could do a complex diff)
    // To be safe and simple: delete all current assignments and re-insert the local state
    // But better: insert upsert logic
    if (localAssignments.value.length === 0) {
       // If local is empty, just clear the table
       await (supabase.from('course_teacher_assignments') as any).delete().neq('id', '00000000-0000-0000-0000-000000000000')
    } else {
       // Standard batch replace: Delete then Insert (simplest for schema without strict complex keys in all envs)
       // This ensures the current state is EXACTLY what the user sees in the matrix
       await (supabase.from('course_teacher_assignments') as any).delete().neq('id', '00000000-0000-0000-0000-000000000000')
       await (supabase.from('course_teacher_assignments') as any).insert(localAssignments.value.map(a => ({
         course_id: a.course_id,
         group_id: a.group_id,
         teacher_id: a.teacher_id
       })))
    }
    
    // Sync permanent state
    assignments.value = JSON.parse(JSON.stringify(localAssignments.value))
    hasChanges.value = false
    alert('Matrix synchronized successfully! The scheduler is now updated.')
  } catch (err) {
    console.error('Logic Violation in Assignment Matrix:', err)
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.font-heading {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
/* Hide scrollbar but keep functionality */
::-webkit-scrollbar {
  height: 8px;
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #f8fafc;
}
::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #cbd5e1;
}
</style>
