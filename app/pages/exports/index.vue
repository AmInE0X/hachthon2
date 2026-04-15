<template>
  <div class="flex flex-col min-h-screen bg-[#f8fafc] dark:bg-slate-950 p-6 lg:p-10 pb-20">
    <!-- Header Row -->
    <div class="flex justify-between items-center mb-10">
      <div class="flex items-center gap-2 text-sm font-bold">
        <span class="text-slate-400 cursor-pointer hover:text-indigo-600" @click="navigateTo('/')">Engine</span>
        <span class="text-slate-300">/</span>
        <span class="text-indigo-600">Reporting</span>
      </div>
      <div class="px-3 py-1 bg-emerald-100 text-emerald-700 text-[0.6rem] font-black uppercase tracking-widest rounded-full border border-emerald-200">
        Reports Service Online
      </div>
    </div>

    <div class="mb-10">
      <h1 class="text-4xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight leading-tight">
        Relational <span class="text-indigo-600">Reports</span> Center
      </h1>
      <p class="text-slate-500 dark:text-slate-400 dark:text-slate-400 font-medium mt-2 w-2/3">
        Generate and export high-fidelity schedules for specific faculties, rooms, or the entire university infrastructure.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
      <!-- Primary Configuration -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 shadow-sm border border-[#f1f5f9] relative overflow-hidden group h-full">
            <div class="absolute -right-20 -top-20 w-64 h-64 bg-indigo-50/50 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
            
            <div class="relative z-10">
                <span class="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest block mb-6">Step 1: Select Neural Context</span>
                
                <div class="space-y-8">
                    <div>
                        <label class="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Target Schedule Package</label>
                        <select 
                            v-model="selectedScheduleId"
                            class="w-full bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 text-slate-800 dark:text-white dark:text-white font-black focus:ring-4 focus:ring-indigo-100 transition-all text-lg appearance-none cursor-pointer"
                        >
                            <option value="">Choose a schedule version...</option>
                            <option v-for="s in schedules" :key="s.id" :value="s.id">
                                {{ s.name }} — {{ new Date(s.generated_at).toLocaleDateString() }} ({{ s.conflict_count }} Conflicts)
                            </option>
                        </select>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Export Format</label>
                            <div class="flex gap-2 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 p-1.5 rounded-2xl">
                                <button 
                                    v-for="f in ['CSV', 'JSON']" 
                                    :key="f"
                                    @click="exportFormat = f"
                                    class="flex-1 py-3 rounded-xl text-xs font-black transition-all uppercase tracking-widest"
                                    :class="exportFormat === f ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-500 dark:text-slate-400 dark:text-slate-400'"
                                >
                                    {{ f }}
                                </button>
                            </div>
                        </div>
                        <div>
                            <label class="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Scope Level</label>
                            <div class="flex gap-2 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 p-1.5 rounded-2xl">
                                <button 
                                    @click="scope = 'unified'"
                                    class="flex-1 py-3 rounded-xl text-xs font-black transition-all uppercase tracking-widest"
                                    :class="scope === 'unified' ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-500 dark:text-slate-400 dark:text-slate-400'"
                                >
                                    Unified Matrix
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <!-- Action Card -->
      <div class="lg:col-span-1">
        <div class="bg-slate-900 rounded-[2.5rem] p-8 text-white h-full flex flex-col shadow-2xl shadow-indigo-100 relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent"></div>
            
            <div class="relative z-10 flex flex-col h-full">
                <div class="mb-10">
                    <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-slate-8000/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2 2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    </div>
                    <h2 class="text-2xl font-black tracking-tight">Generate Report</h2>
                    <p class="text-slate-400 text-sm font-medium mt-2">The engine will aggregate all relational nodes into a flat-file binary.</p>
                </div>

                <div class="space-y-6 mt-auto">
                    <div v-if="loading" class="space-y-3">
                        <div class="flex justify-between text-[0.6rem] font-black uppercase tracking-widest text-indigo-400">
                            <span>Bbuilding Matrix...</span>
                            <span>{{ progress }}%</span>
                        </div>
                        <div class="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div class="bg-indigo-50 dark:bg-slate-8000 h-full transition-all duration-300" :style="{ width: progress + '%' }"></div>
                        </div>
                    </div>

                    <button 
                        @click="handleExport"
                        :disabled="!selectedScheduleId || loading"
                        class="w-full py-5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-30 disabled:hover:bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-500/20 transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
                    >
                        <span v-if="loading" class="loading loading-spinner loading-xs text-white"></span>
                        {{ loading ? 'Generating...' : 'Start Binary Export' }}
                    </button>
                    
                    <p class="text-[0.6rem] text-center text-slate-500 dark:text-slate-400 dark:text-slate-400 font-black uppercase tracking-[0.2em] leading-relaxed">
                        Data nodes identified: {{ selectedSchedule?.conflict_count || 0 }} potential collisions mapped
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>

    <!-- Background Decoration -->
    <div class="fixed -bottom-32 -right-32 w-96 h-96 bg-indigo-50 dark:bg-slate-800 rounded-full blur-[100px] opacity-70 pointer-events-none"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { definePageMeta, useSupabaseClient, navigateTo } from '#imports'
import type { Session } from '~~/types'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const supabase = useSupabaseClient()
const schedules = ref<any[]>([])
const selectedScheduleId = ref('')
const exportFormat = ref('CSV')
const scope = ref('unified')
const loading = ref(false)
const progress = ref(0)

const selectedSchedule = computed(() => schedules.value.find(s => s.id === selectedScheduleId.value))

onMounted(async () => {
    const { data } = await supabase.from('schedules').select('*').order('generated_at', { ascending: false })
    schedules.value = data || []
    if (schedules.value.length > 0) {
        selectedScheduleId.value = schedules.value[0].id
    }
})

async function handleExport() {
    if (!selectedScheduleId.value || loading.value) return
    
    loading.value = true
    progress.value = 10
    
    try {
        // 1. Fetch Big Context
        progress.value = 30
        const { data: rawSessions, error } = await supabase
            .from('sessions')
            .select(`
                *,
                course:courses(name, code),
                teacher:teachers(full_name),
                room:rooms(code),
                group:groups(name),
                timeslot:timeslots(day, start_time, end_time)
            `)
            .eq('schedule_id', selectedScheduleId.value)
        
        const sessions = rawSessions as Session[] | null
        
        if (error) throw error
        progress.value = 60

        // 2. Logic Mapping
        const rows = (sessions || []).map(s => ({
            Day: s.timeslot?.day || '',
            Time: `${s.timeslot?.start_time?.substring(0, 5)} - ${s.timeslot?.end_time?.substring(0, 5)}`,
            Course: s.course?.name || '',
            Code: s.course?.code || '',
            Teacher: s.teacher?.full_name || '',
            Room: s.room?.code || '',
            Group: s.group?.name || '',
            Type: s.type || 'N/A'
        }))

        progress.value = 85

        if (exportFormat.value === 'CSV') {
            downloadCSV(rows)
        } else {
            downloadJSON(rows)
        }

        progress.value = 100
        setTimeout(() => {
            loading.value = false
            progress.value = 0
        }, 1000)

    } catch (err: any) {
        alert('Neural Export Failed: ' + err.message)
        loading.value = false
        progress.value = 0
    }
}

function downloadCSV(data: any[]) {
    if (data.length === 0) return
    const headers = Object.keys(data[0]).join(',')
    const csvRows = data.map(row => 
        Object.values(row).map(val => `"${val}"`).join(',')
    )
    const csvContent = [headers, ...csvRows].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `chronogrid_export_${selectedSchedule.value?.name.replace(/\s+/g, '_').toLowerCase()}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
}

function downloadJSON(data: any[]) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `chronogrid_export_${selectedSchedule.value?.name.replace(/\s+/g, '_').toLowerCase()}.json`
    link.click()
}
</script>
