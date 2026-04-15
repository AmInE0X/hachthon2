<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] dark:bg-slate-950 min-h-screen">
    <!-- Top Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div class="text-[0.6rem] font-black text-slate-300 uppercase tracking-[0.3em] mb-2">Physical Layer</div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight lowercase first-letter:uppercase font-heading">Campus <span class="text-indigo-600">Infrastructure</span></h1>
        <p class="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-400 mt-1 font-medium">Manage physical assets, room distribution, and laboratory capacity.</p>
      </div>
      <button class="h-12 bg-indigo-600 hover:bg-indigo-700 text-white border-none gap-2 px-6 shadow-xl shadow-indigo-100 rounded-2xl font-black text-[0.65rem] uppercase tracking-widest transition-all active:scale-95 flex items-center" @click="openModal">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        Register Building
      </button>
    </div>

    <!-- Stats Matrix -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600 font-black text-xs">B</div>
        <div>
          <p class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Buildings</p>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight">{{ buildings.length }}</span>
          </div>
        </div>
      </div>
      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-slate-800 flex items-center justify-center text-emerald-600 font-black text-xs">R</div>
        <div>
          <p class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest mb-1">Active Rooms</p>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight">{{ totalRooms }}</span>
          </div>
        </div>
      </div>
      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 font-black text-xs">C</div>
        <div>
          <p class="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest mb-1">Global Capacity</p>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight">{{ totalCapacity }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Inventory Table -->
    <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 dark:border-slate-800 shadow-sm overflow-hidden min-h-[500px]">
      <table class="w-full border-collapse">
        <thead class="bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 text-slate-400 text-[0.6rem] font-black uppercase tracking-[0.2em]">
          <tr>
            <th class="px-10 py-5 text-left border-none">Building Identity</th>
            <th class="px-10 py-5 text-left border-none">Deployment Area</th>
            <th class="px-10 py-5 text-center border-none">Room Matrix</th>
            <th class="px-10 py-5 text-right border-none">Operations</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in buildings" :key="b.id" class="border-t border-slate-50 hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 transition-all group relative">
            <td class="px-10 py-8 relative">
              <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-indigo-600 scale-y-0 group-hover:scale-y-100 transition-transform"></div>
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 dark:text-slate-400 uppercase font-black text-xs shadow-inner">
                   {{ b.name.slice(0, 2) }}
                </div>
                <div>
                   <span class="block font-black text-slate-800 dark:text-white dark:text-white text-lg tracking-tight leading-none mb-2 group-hover:text-indigo-900">{{ b.name }}</span>
                   <span class="text-[0.6rem] font-black text-slate-400 uppercase tracking-widest italic group-hover:text-indigo-500/50">BUILDING_UID: {{ b.id.substring(0,8) }}</span>
                </div>
              </div>
            </td>
            <td class="px-10 py-8">
                <span class="text-sm font-bold text-slate-500 dark:text-slate-400 dark:text-slate-400 uppercase tracking-widest">{{ b.location || 'Core Campus' }}</span>
            </td>
            <td class="px-10 py-8">
              <div class="flex justify-center gap-3">
                 <div 
                    v-for="(count, type) in getRoomDistribution(b)" 
                    :key="type" 
                    class="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 dark:border-slate-700 text-slate-500 dark:text-slate-400 dark:text-slate-400 px-3 py-1 rounded-lg text-[0.6rem] font-black uppercase tracking-widest"
                 >
                    {{ type }}: {{ count }}
                 </div>
                 <div v-if="!b.rooms?.length" class="text-slate-300 text-[0.65rem] italic font-black uppercase tracking-widest opacity-50">No Nodes Assigned</div>
              </div>
            </td>
            <td class="px-10 py-8 text-right">
              <div class="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                 <button @click="deleteBuilding(b.id)" class="bg-red-50 dark:bg-slate-800 text-red-600 w-10 h-10 rounded-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm">
                   <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                 </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Neural Asset Modal -->
    <dialog id="building_modal" class="modal">
      <div class="modal-box bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 max-w-md shadow-2xl border border-slate-100 dark:border-slate-800 dark:border-slate-800">
        <h3 class="font-black text-3xl text-slate-800 dark:text-white dark:text-white tracking-tight mb-2 uppercase italic">New Identity</h3>
        <p class="text-[0.65rem] font-black text-slate-300 uppercase tracking-[0.3em] mb-10 block">Register Physical Infrastructure Node</p>
        
        <form @submit.prevent="saveBuilding" class="space-y-8">
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Building Designation</label>
             <input v-model="form.name" type="text" placeholder="e.g. Science Hall" class="w-full bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white outline-none focus:ring-4 focus:ring-indigo-100 transition-all" required />
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Geospatial Coordinate</label>
             <input v-model="form.location" type="text" placeholder="e.g. North Gate" class="w-full bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white outline-none focus:ring-4 focus:ring-indigo-100 transition-all" />
          </div>

          <div class="pt-6 flex gap-3">
            <button type="button" @click="closeModal" class="flex-1 py-5 bg-slate-100 dark:bg-slate-800 text-slate-400 font-black rounded-2xl hover:bg-slate-200 transition-all uppercase text-[0.65rem] tracking-[0.2em]">Discard</button>
            <button type="submit" :disabled="saving" class="flex-[1.5] py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all uppercase text-[0.65rem] tracking-[0.2em]">
               {{ saving ? 'Syncing...' : 'Establish Node' }}
            </button>
          </div>
        </form>
      </div>
      <form method="dialog" class="modal-backdrop bg-slate-900/60 backdrop-blur-md">
        <button>close</button>
      </form>
    </dialog>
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
const buildings = ref<any[]>([])
const loading = ref(true)
const saving = ref(false)
const form = ref({ name: '', location: '' })

async function fetchBuildings() {
  loading.value = true
  try {
    const { data } = await (supabase.from('buildings') as any).select('*, rooms(*)').order('name')
    if (data) buildings.value = data
  } finally {
    loading.value = false
  }
}

const totalRooms = computed(() => {
  return buildings.value.reduce((acc, b) => acc + (b.rooms?.length || 0), 0)
})

const totalCapacity = computed(() => {
  return buildings.value.reduce((acc, b) => {
    return acc + (b.rooms?.reduce((sum: number, r: any) => sum + (r.capacity || 0), 0) || 0)
  }, 0)
})

function getRoomDistribution(building: any) {
  if (!building.rooms) return {}
  const dist: Record<string, number> = {}
  building.rooms.forEach((r: any) => {
    const type = r.type || 'unknown'
    dist[type] = (dist[type] || 0) + 1
  })
  return dist
}

function openModal() {
  (document.getElementById('building_modal') as any).showModal()
}

function closeModal() {
  (document.getElementById('building_modal') as any).close()
}

async function saveBuilding() {
  saving.value = true
  try {
    const { error } = await (supabase.from('buildings') as any).insert([form.value])
    if (!error) {
       form.value = { name: '', location: '' }
       closeModal()
       await fetchBuildings()
    }
  } finally {
    saving.value = false
  }
}

async function deleteBuilding(id: string) {
  if (!confirm('Neural Protocol Alert: Destroying this node will remove all associated room data. Continue?')) return
  const { error } = await (supabase.from('buildings') as any).delete().eq('id', id)
  if (!error) {
    await fetchBuildings()
  }
}

onMounted(() => {
  fetchBuildings()
})
</script>

<style scoped>
.font-heading {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
</style>
