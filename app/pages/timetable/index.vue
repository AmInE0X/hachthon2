<template>
  <div class="max-w-4xl mx-auto p-4 md:p-8 mt-10">
    <div class="card bg-base-100 shadow-xl border border-base-200">
      <div class="card-body">
        <h2 class="card-title text-3xl font-bold mb-2">Generate Timetable</h2>
        <p class="text-base-content/70 mb-6">Configure the scheduling algorithm constraints and optimization passes.</p>
        
        <div class="space-y-6">
          <div class="form-control w-full">
            <label class="label"><span class="label-text font-semibold">Schedule Name</span></label>
            <input v-model="form.name" type="text" placeholder="e.g. Fall Semester 2024" class="input input-bordered w-full" />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 rounded-lg border border-base-300 bg-base-200/50">
              <label class="cursor-pointer label justify-start gap-4">
                <input v-model="form.useLocalSearch" type="checkbox" class="toggle toggle-primary" />
                <div>
                  <span class="label-text font-bold block">Local Search Optimization</span>
                  <span class="text-xs text-base-content/70">Performs hundreds of swap iterations after initial placement to improve soft constraint adherence.</span>
                </div>
              </label>
            </div>

            <div class="p-4 rounded-lg border border-base-300 bg-base-200/50">
              <label class="cursor-pointer label justify-start gap-4">
                <input v-model="form.useAI" type="checkbox" class="toggle toggle-accent" />
                <div>
                  <span class="label-text font-bold block">Gemini AI Resolver</span>
                  <span class="text-xs text-base-content/70">Passes unresolved conflicts to the Gemini 1.5 model for creative constraint easing.</span>
                </div>
              </label>
            </div>
          </div>

          <div v-if="scheduler.progress.value.length > 0" class="mt-6 p-4 bg-black text-green-400 font-mono text-sm rounded-lg shadow-inner h-48 overflow-y-auto">
            <div v-for="(log, i) in scheduler.progress.value" :key="i" class="mb-1">
              {{ log }}
            </div>
            <div v-if="scheduler.loading.value" class="animate-pulse flex gap-2 items-center mt-2">
              <div class="w-2 h-2 bg-green-400 rounded-full"></div>
              <div class="w-2 h-2 bg-green-400 rounded-full delay-75"></div>
              <div class="w-2 h-2 bg-green-400 rounded-full delay-150"></div>
            </div>
          </div>
        </div>

        <div class="card-actions justify-end mt-8">
          <button class="btn btn-outline" @click="$router.push('/')" :disabled="scheduler.loading.value">Cancel</button>
          <button class="btn btn-primary" @click="runGeneration" :disabled="scheduler.loading.value || !form.name">
            <span v-if="scheduler.loading.value" class="loading loading-spinner"></span>
            {{ scheduler.loading.value ? 'Generating...' : 'Start Execution' }}
          </button>
        </div>
        
        <div v-if="scheduler.result.value" class="alert alert-success mt-4 shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <div>
            <h3 class="font-bold">Schedule Generated!</h3>
            <div class="text-sm">Created {{ scheduler.result.value.sessionCount }} sessions with {{ scheduler.result.value.conflictCount }} conflicts.</div>
          </div>
          <button class="btn btn-sm" @click="$router.push(`/timetable/view?id=${scheduler.result.value.schedule.id}`)">View Grid</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useScheduler } from '~/composables/useScheduler'
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const scheduler = useScheduler()

const form = ref({
  name: `Schedule ${new Date().toISOString().slice(0, 10)}`,
  useLocalSearch: true,
  useAI: false
})

async function runGeneration() {
  await scheduler.generate(form.value)
}
</script>
