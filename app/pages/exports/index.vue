<template>
  <div class="p-4 md:p-8 max-w-7xl mx-auto">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-3xl font-bold font-heading">Export Engine</h1>
        <p class="text-base-content/60">Generate PDF or CSV reports for all departments or custom scopes.</p>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="card bg-base-100 shadow-xl border border-base-200">
        <div class="card-body">
          <h2 class="card-title text-primary"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9ZM9.75 12.75l3 3m0 0 3-3m-3 3v-7.5" /></svg> Batch PDF Render</h2>
          <p class="text-sm text-base-content/70 mb-4">Select multiple sets of schedules to compile into a single paginated PDF book.</p>
          
          <div class="form-control w-full mb-4">
            <select class="select select-bordered w-full">
              <option disabled selected>Select View Scope</option>
              <option>All Teachers (45 Pages)</option>
              <option>All Rooms (24 Pages)</option>
              <option>All Levels & Groups (8 Pages)</option>
            </select>
          </div>

          <div class="card-actions justify-end mt-auto">
            <button class="btn btn-primary" @click="mockExport" :disabled="loading">
              <span v-if="loading" class="loading loading-spinner"></span> Build PDF Book
            </button>
          </div>
        </div>
      </div>

       <div class="card bg-base-100 shadow-xl border border-base-200">
        <div class="card-body">
          <h2 class="card-title text-secondary"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3h-7.5m-7.5 0c-.621 0-1.125-.504-1.125-1.125M9.75 17.625v-1.5c0-.621.504-1.125 1.125-1.125m1.125 2.625v-1.5c0-.621-.504-1.125-1.125-1.125m-1.125 2.625h-7.5" /></svg> Raw Data (Excel)</h2 >
          <p class="text-sm text-base-content/70 mb-4">Export raw relational tables to .xlsx for custom external analysis.</p>
          
          <div class="form-control w-full mb-4">
            <select class="select select-bordered w-full">
              <option disabled selected>Select Table</option>
              <option>Unified Schedule Entries (Flat)</option>
              <option>Faculty Load Matrix</option>
            </select>
          </div>

          <div class="card-actions justify-end mt-auto">
            <button class="btn btn-secondary" @click="mockExport" :disabled="loading">
              <span v-if="loading" class="loading loading-spinner"></span> Download .xlsx
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const loading = ref(false)

function mockExport() {
  loading.value = true
  setTimeout(() => loading.value = false, 1500)
}
</script>
