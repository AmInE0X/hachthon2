<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] min-h-screen">
    <!-- Top Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-4xl font-black text-slate-900 tracking-tight">Curriculum Inventory</h1>
        <p class="text-sm text-slate-500 mt-1">Manage academic loads, session distribution, and faculty assignments.</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="exportCSV" class="btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm gap-2 px-5 rounded-lg font-bold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          Export CSV
        </button>
        <button @click="navigateTo('/data')" class="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none gap-2 px-6 shadow-md rounded-lg font-bold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Manage Data
        </button>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="flex flex-wrap gap-4 items-center">
      <!-- Search Input -->
      <div class="relative flex-1 max-w-sm">
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search courses..." 
          class="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900"
        >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      </div>

      <!-- Level Filter -->
      <select v-model="selectedLevel" class="px-4 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-900 text-sm focus:ring-4 focus:ring-indigo-50">
        <option value="">All Levels</option>
        <option v-for="l in levels" :key="l.id" :value="l.id">{{ l.name }}</option>
      </select>

      <!-- Department Filter -->
      <select v-model="selectedDept" class="px-4 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-900 text-sm focus:ring-4 focus:ring-indigo-50">
        <option value="">All Departments</option>
        <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
      </select>
    </div>

    <!-- Main List Container -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[400px]">
      <!-- Header Row -->
      <div class="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-100 text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">
        <div class="col-span-2">Code</div>
        <div class="col-span-4">Course Name</div>
        <div class="col-span-1 text-center">Level</div>
        <div class="col-span-3 text-center">Sessions (H)</div>
        <div class="col-span-2 text-center">Actions</div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-20 text-slate-400">
        <span class="loading loading-spinner loading-lg text-indigo-500 mb-4"></span>
        <p class="font-bold animate-pulse">Synchronizing academic data...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredCourses.length === 0" class="flex flex-col items-center justify-center py-20 text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12 opacity-20 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
        <p class="font-bold">No courses found matching your criteria</p>
      </div>

      <!-- Course Rows -->
      <div v-for="course in filteredCourses" :key="course.id" class="grid grid-cols-12 gap-4 px-6 py-6 border-b border-slate-50 items-center hover:bg-slate-50 transition-colors group relative">
        <div class="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 scale-y-0 group-hover:scale-y-100 transition-transform"></div>
        <div class="col-span-2 font-bold text-sm text-indigo-600 pl-2">{{ course.code }}</div>
        <div class="col-span-4">
          <p class="font-bold text-slate-800 text-sm tracking-tight">{{ course.name }}</p>
          <p class="text-[0.65rem] font-bold uppercase text-slate-400 tracking-wider">{{ course.departments?.name || 'Unassigned' }}</p>
        </div>
        <div class="col-span-1 flex justify-center">
          <span class="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-bold">{{ course.levels?.name || 'N/A' }}</span>
        </div>
        <div class="col-span-3 flex justify-center gap-6">
          <div class="flex flex-col items-center">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase mb-1">LEC</span>
            <div class="bg-indigo-50 px-3 py-1 rounded-lg text-xs font-black text-indigo-700">{{ course.num_lectures }}</div>
          </div>
          <div class="flex flex-col items-center">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase mb-1">TD</span>
            <div class="bg-emerald-50 px-3 py-1 rounded-lg text-xs font-black text-emerald-700">{{ course.num_td }}</div>
          </div>
          <div class="flex flex-col items-center">
            <span class="text-[0.6rem] font-bold text-slate-400 uppercase mb-1">TP</span>
            <div class="bg-amber-50 px-3 py-1 rounded-lg text-xs font-black text-amber-700">{{ course.num_tp }}</div>
          </div>
        </div>
        <div class="col-span-2 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button @click="deleteCourse(course.id)" class="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm">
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
      (supabase.from('courses') as any).select('*, levels(name), departments(name)').order('code'),
      (supabase.from('departments') as any).select('*').order('name'),
      (supabase.from('levels') as any).select('*').order('name')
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
  if (!confirm('Are you sure you want to delete this course from the inventory? This cannot be undone.')) return
  
  const { error } = await (supabase.from('courses') as any).delete().eq('id', id)
  if (!error) {
    courses.value = courses.value.filter(c => c.id !== id)
  } else {
    alert('Could not delete course. It may be linked to active schedule sessions.')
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

  const csvContent = "data:text/csv;charset=utf-8," 
    + headers.join(",") + "\n"
    + rows.map(e => e.join(",")).join("\n")

  const encodedUri = encodeURI(csvContent)
  const link = document.createElement("a")
  link.setAttribute("href", encodedUri)
  link.setAttribute("download", "curriculum_inventory.csv")
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
/* Scoped styles for micro-animations if needed */
</style>
