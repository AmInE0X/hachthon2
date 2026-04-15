<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] dark:bg-slate-950 min-h-screen">
    <!-- Top Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div class="text-xs font-black text-slate-300 uppercase tracking-[0.3em] mb-2">Curriculum Layer</div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Academic <span class="text-indigo-600">Inventory</span></h1>
        <p class="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-400 mt-1 font-medium">Manage course weights, session distribution, and departmental curricula.</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="exportCSV" class="h-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 text-slate-700 dark:text-slate-200 dark:text-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 shadow-sm gap-2 px-6 rounded-2xl font-black text-[0.65rem] uppercase tracking-widest transition-all active:scale-95 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          Export CSV
        </button>
        <button @click="navigateTo('/data')" class="h-12 bg-indigo-600 hover:bg-indigo-700 text-white border-none gap-2 px-6 shadow-xl shadow-indigo-100 rounded-2xl font-black text-[0.65rem] uppercase tracking-widest transition-all active:scale-95 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Manage Data
        </button>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="flex flex-wrap gap-4 items-center">
      <div class="relative flex-1 max-w-sm">
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search by code or name..." 
          class="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white text-sm"
        >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </div>

      <select v-model="selectedLevel" class="px-5 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 rounded-2xl font-black text-slate-500 dark:text-slate-400 dark:text-slate-400 text-[0.65rem] uppercase tracking-widest focus:ring-4 focus:ring-indigo-50 outline-none cursor-pointer">
        <option value="">All Academic Levels</option>
        <option v-for="l in levels" :key="l.id" :value="l.id">{{ l.name }}</option>
      </select>

      <select v-model="selectedDept" class="px-5 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 dark:border-slate-700 rounded-2xl font-black text-slate-500 dark:text-slate-400 dark:text-slate-400 text-[0.65rem] uppercase tracking-widest focus:ring-4 focus:ring-indigo-50 outline-none cursor-pointer">
        <option value="">All Departments</option>
        <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
      </select>
    </div>

    <!-- Main List Container -->
    <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm overflow-hidden min-h-[500px]">
      <!-- Header Row -->
      <div class="grid grid-cols-12 gap-4 px-10 py-5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800 dark:border-slate-800 text-[0.6rem] font-black text-slate-400 uppercase tracking-[0.2em]">
        <div class="col-span-2">Node Code</div>
        <div class="col-span-4">Course Designation</div>
        <div class="col-span-1 text-center">Layer</div>
        <div class="col-span-3 text-center">Session Metrics</div>
        <div class="col-span-2 text-right">Operations</div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-40 text-slate-400">
        <div class="w-16 h-16 rounded-[2rem] bg-indigo-50 dark:bg-slate-800 flex items-center justify-center mb-6">
           <span class="loading loading-spinner loading-md text-indigo-500"></span>
        </div>
        <p class="font-black text-[0.6rem] uppercase tracking-[0.3em] animate-pulse">Neural Data Syncing...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredCourses.length === 0" class="flex flex-col items-center justify-center py-40 text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-20 h-20 opacity-5 mb-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
        <p class="font-black text-[0.65rem] uppercase tracking-[0.2em]">No Curriculum Nodes Detected</p>
      </div>

      <!-- Course Rows -->
      <div v-for="course in filteredCourses" :key="course.id" class="grid grid-cols-12 gap-4 px-10 py-8 border-b border-slate-50 items-center hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 transition-all group relative">
        <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-600 scale-y-0 group-hover:scale-y-100 transition-transform"></div>
        <div class="col-span-2 font-black text-sm text-indigo-600 tracking-tighter italic">CH//{{ course.code }}</div>
        <div class="col-span-4">
          <p class="font-black text-slate-800 dark:text-white dark:text-white text-base tracking-tight leading-none mb-2 group-hover:text-indigo-900">{{ course.name }}</p>
          <p class="text-[0.65rem] font-bold uppercase text-slate-400 tracking-[0.15em] italic">{{ course.departments?.name || 'Unassigned Dept' }}</p>
        </div>
        <div class="col-span-1 flex justify-center">
          <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 dark:text-slate-300 rounded-lg text-[0.65rem] font-black uppercase tracking-widest">{{ course.levels?.name || 'N/A' }}</span>
        </div>
        <div class="col-span-3 flex justify-center gap-4">
          <div class="text-center w-14">
            <span class="text-[0.55rem] font-black text-slate-300 uppercase block mb-1">LEC</span>
            <div class="bg-indigo-50 dark:bg-slate-800 border border-indigo-100 h-9 flex items-center justify-center rounded-xl text-xs font-black text-indigo-700">{{ course.num_lectures }}</div>
          </div>
          <div class="text-center w-14">
            <span class="text-[0.55rem] font-black text-slate-300 uppercase block mb-1">TD</span>
            <div class="bg-emerald-50 dark:bg-slate-800 border border-emerald-100 h-9 flex items-center justify-center rounded-xl text-xs font-black text-emerald-700">{{ course.num_td }}</div>
          </div>
          <div class="text-center w-14">
            <span class="text-[0.55rem] font-black text-slate-300 uppercase block mb-1">TP</span>
            <div class="bg-amber-50 border border-amber-100 h-9 flex items-center justify-center rounded-xl text-xs font-black text-amber-700">{{ course.num_tp }}</div>
          </div>
        </div>
        <div class="col-span-2 flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
          <button @click="deleteCourse(course.id)" class="w-10 h-10 rounded-xl bg-red-50 dark:bg-slate-800 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    </div>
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
const courses = ref<any[]>([])
const departments = ref<any[]>([])
const levels = ref<any[]>([])

// Filters state
const searchQuery = ref('')
const selectedLevel = ref('')
const selectedDept = ref('')

async function fetchData() {
  loading.value = true
  try {
    const [cRes, dRes, lRes] = await Promise.all([
      (supabase.from('courses') as any).select('*, levels(name), departments(name)').order('code', { ascending: true }),
      (supabase.from('departments') as any).select('*').order('name', { ascending: true }),
      (supabase.from('levels') as any).select('*').order('name', { ascending: true })
    ])

    if (cRes.data) courses.value = cRes.data
    if (dRes.data) departments.value = dRes.data
    if (lRes.data) levels.value = lRes.data
  } catch (e) {
    console.error('Fetch error:', e)
  } finally {
    loading.value = false
  }
}

const filteredCourses = computed(() => {
  return courses.value.filter(c => {
    const matchesSearch = !searchQuery.value || 
      c.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
      c.code.toLowerCase().includes(searchQuery.value.toLowerCase())
    
    const matchesLevel = !selectedLevel.value || c.level_id === selectedLevel.value
    const matchesDept = !selectedDept.value || c.department_id === selectedDept.value

    return matchesSearch && matchesLevel && matchesDept
  })
})

async function deleteCourse(id: string) {
  if (!confirm('Are you sure you want to delete this curriculum node? This cannot be undone.')) return
  
  const { error } = await (supabase.from('courses') as any).delete().eq('id', id)
  if (!error) {
    courses.value = courses.value.filter(c => c.id !== id)
  } else {
    alert('Logic Violation: Could not delete course. It may be linked to active schedule sessions.')
  }
}

function exportCSV() {
  const headers = ['Code', 'Name', 'Department', 'Level', 'LEC', 'TD', 'TP']
  const rows = filteredCourses.value.map(c => [
    c.code,
    c.name,
    c.departments?.name || 'Unassigned',
    c.levels?.name || 'N/A',
    c.num_lectures,
    c.num_td,
    c.num_tp
  ])

  const csvRows = [headers.join(','), ...rows.map(row => row.map(v => `"${v}"`).join(','))].join('\n')
  const blob = new Blob([csvRows], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.setAttribute("href", url)
  link.setAttribute("download", `chronogrid_curriculum_${new Date().toISOString().slice(0,10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.group:hover .group-hover\:text-indigo-900 {
  color: #312e81;
}
</style>
