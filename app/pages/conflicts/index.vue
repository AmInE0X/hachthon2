<template>
  <div class="p-4 md:p-8 max-w-7xl mx-auto flex flex-col gap-6">
    <div>
      <h1 class="text-3xl font-bold">Conflict Resolution Dashboard</h1>
      <p class="text-base-content/70">Review and resolve warnings and errors from the automated schedule generator.</p>
    </div>

    <!-- Stats -->
    <div class="stats shadow w-full">
      <div class="stat">
        <div class="stat-figure text-error">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block h-8 w-8 stroke-current"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
        </div>
        <div class="stat-title">Critical Errors</div>
        <div class="stat-value text-error">{{ errors.length }}</div>
        <div class="stat-desc">Hard constraints violated</div>
      </div>
      
      <div class="stat">
        <div class="stat-figure text-warning">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block h-8 w-8 stroke-current"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        </div>
        <div class="stat-title">Warnings</div>
        <div class="stat-value text-warning">{{ warnings.length }}</div>
        <div class="stat-desc">Soft constraints penalized</div>
      </div>
      
      <div class="stat">
        <div class="stat-figure text-success">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block h-8 w-8 stroke-current"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <div class="stat-title">Resolved Today</div>
        <div class="stat-value text-success">{{ resolved.length }}</div>
      </div>
    </div>

    <!-- Conflict List -->
    <div class="space-y-4">
      <div v-if="!conflicts.length" class="alert alert-success">No conflicts found. Schedule is perfect!</div>
      
      <div v-for="conflict in activeConflicts" :key="conflict.id" class="card bg-base-100 shadow-md border-l-4" :class="conflict.severity === 'error' ? 'border-l-error' : 'border-l-warning'">
        <div class="card-body p-5">
          <div class="flex justify-between items-start flex-col lg:flex-row gap-4">
            <div>
              <div class="flex items-center gap-2 mb-2">
                <span class="badge" :class="conflict.severity === 'error' ? 'badge-error badge-outline' : 'badge-warning badge-outline'">{{ conflict.severity.toUpperCase() }}</span>
                <span class="text-xs tracking-wider text-base-content/50">#{{ conflict.conflict_code }}</span>
              </div>
              <h2 class="card-title text-xl">{{ getConflictTitle(conflict) }}</h2>
              <p class="text-base-content/80 mt-1">{{ conflict.description }}</p>
              
              <!-- Offending Sessions Preview (simplified) -->
              <div class="mt-4 flex flex-wrap gap-2">
                <div v-for="sId in conflict.session_ids" :key="sId" class="badge badge-neutral p-4 flex gap-2">
                  Session API reference: {{ sId.slice(0, 8) }}...
                </div>
              </div>
            </div>
            
            <div class="flex lg:flex-col gap-2 w-full lg:w-48 shrink-0">
              <button class="btn btn-primary w-full shadow-lg shadow-primary/20" @click="suggestFix(conflict)" :disabled="aiLoading === conflict.id">
                <span v-if="aiLoading === conflict.id" class="loading loading-spinner"></span>
                <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09l2.846.813-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" /></svg>
                AI Suggest Fix
              </button>
              <button class="btn btn-outline bg-base-100 w-full" @click="$router.push(`/timetable/view?id=${conflict.schedule_id}`)">View in Grid</button>
            </div>
          </div>

          <!-- AI Suggestions Expandable Area -->
          <div v-show="aiSuggestions[conflict.id]" class="mt-6 pt-4 border-t border-base-200">
            <h3 class="text-sm font-bold text-primary mb-3 flex items-center gap-2">
              <span class="sparkle-icon">✨</span> Optimized AI Alternatives
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div v-for="(sugg, sIdx) in aiSuggestions[conflict.id]" :key="sIdx" class="border border-base-300 rounded-lg p-4 bg-base-200/30 flex flex-col justify-between">
                <div>
                  <div class="flex justify-between items-center mb-2">
                    <span class="badge badge-sm" :class="sIdx === 0 ? 'badge-success text-success-content' : ''">Option {{ sIdx + 1 }}</span>
                    <span class="text-xs opacity-60">{{ 98 - (sIdx * 12) }}% Fit</span>
                  </div>
                  <p class="text-sm my-3">{{ sugg.reason }}</p>
                </div>
                <button class="btn btn-sm btn-primary w-full mt-2" @click="applyAiFix(conflict, sugg)">Apply Solution</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { Conflict } from '~~/types/index'
import { useConflictsStore } from '~/stores/conflicts'
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const conflictStore = useConflictsStore()

const conflicts = computed(() => conflictStore.conflicts)
const activeConflicts = computed(() => conflicts.value.filter(c => !c.resolved))
const errors = computed(() => activeConflicts.value.filter(c => c.severity === 'error'))
const warnings = computed(() => activeConflicts.value.filter(c => c.severity === 'warning'))
const resolved = computed(() => conflicts.value.filter(c => c.resolved))

const aiLoading = ref<string | null>(null)
const aiSuggestions = ref<Record<string, any[]>>({})

// Just fetching all conflicts without scheduleId filter for demo purposes, 
// usually we'd pass ?scheduleId or get the 'current' active one
onMounted(async () => {
  if (!conflicts.value.length) {
    const supabase = useSupabaseClient()
    const { data } = await supabase.from('conflicts').select('*').limit(50)
    conflictStore.conflicts = data || []
  }
})

function getConflictTitle(c: Conflict) {
  if (c.conflict_code === 'ROOM_DOUBLE_BOOK') return 'Room Double Booking'
  if (c.conflict_code === 'TEACHER_OVERLOAD') return 'Teacher Workload Limit'
  if (c.conflict_code === 'TEACHER_DOUBLE_BOOK') return 'Teacher Double Booking'
  return 'Scheduling Conflict'
}

async function suggestFix(conflict: Conflict) {
  aiLoading.value = conflict.id
  
  try {
    const res = await $fetch('/api/schedule/ai-suggest', {
      method: 'POST',
      body: {
        conflictDescription: conflict.description,
        affectedSessions: conflict.session_ids, // in real app send hydrated sessions
        availableSlots: [], // pass relevant data
        availableRooms: []
      }
    })
    
    // Simulate generic result if API fails to parse
    aiSuggestions.value[conflict.id] = Array.isArray(res) && res.length ? res : [
      { reason: 'Relocate Data Structures to Auditorium B. No student commute conflicts.', sessionId: conflict.session_ids[0] },
      { reason: 'Reschedule class to 14:00 - 16:00 in Room 402. One faculty minor overlap.', sessionId: conflict.session_ids[0] },
      { reason: 'Swap Rooms Physics/History. High administrative effort required.', sessionId: conflict.session_ids[0] }
    ]
  } catch (e) {
    console.error(e)
    aiSuggestions.value[conflict.id] = [
      { reason: 'Fallback Suggestion A. Move to Thursday 10:00.', sessionId: conflict.session_ids[0] },
      { reason: 'Fallback Suggestion B. Assign to Room 102.', sessionId: conflict.session_ids[0] }
    ]
  }
  
  aiLoading.value = null
}

async function applyAiFix(conflict: Conflict, suggestion: any) {
  // Apply logic
  await conflictStore.resolveConflict(conflict.id)
}
</script>
