<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-3xl font-bold">Faculty Roster</h1>
        <p class="text-base-content/60">Manage professors, capacities, and unavailability.</p>
      </div>
      <button class="btn btn-secondary">+ Add Faculty</button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Mock cards for demonstration -->
      <div class="card bg-base-100 shadow-xl border border-base-200">
        <div class="card-body p-5">
          <div class="flex items-center gap-4 border-b border-base-200 pb-4 mb-4">
            <div class="avatar placeholder">
              <div class="bg-neutral text-neutral-content rounded-full w-12">
                <span>SH</span>
              </div>
            </div>
            <div>
              <h2 class="card-title text-lg">Dr. Sarah Higgins</h2>
              <p class="text-xs text-base-content/60">Computer Science</p>
            </div>
          </div>
          
          <div class="space-y-2 mb-4">
            <div class="flex justify-between text-sm">
              <span class="text-base-content/70">Assigned Load</span>
              <span class="font-bold text-accent">18h / 20h</span>
            </div>
            <progress class="progress progress-accent w-full" value="18" max="20"></progress>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase text-base-content/50 mb-2">Unavailable Rules</h3>
            <div class="flex gap-2 text-xs flex-wrap">
              <span class="badge badge-soft badge-error">Mon 08:00 - 11:00</span>
              <span class="badge badge-soft badge-error">Wed 15:00 - 18:00</span>
            </div>
          </div>
        </div>
      </div>

       <div class="card bg-base-100 shadow-xl border border-base-200">
        <div class="card-body p-5">
          <div class="flex items-center gap-4 border-b border-base-200 pb-4 mb-4">
            <div class="avatar placeholder disabled">
              <div class="bg-warning/20 text-warning rounded-full w-12 ring ring-warning ring-offset-2 ring-offset-base-100">
                <span>AM</span>
              </div>
            </div>
            <div>
              <h2 class="card-title text-lg">Prof. Aris Miller</h2>
              <p class="text-xs text-base-content/60">Mathematics</p>
            </div>
          </div>
          
          <div class="space-y-2 mb-4">
            <div class="flex justify-between text-sm">
              <span class="text-base-content/70">Assigned Load</span>
              <span class="font-bold text-error">22h / 20h (Over)</span>
            </div>
            <progress class="progress progress-error w-full" value="22" max="20"></progress>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase text-base-content/50 mb-2">Unavailable Rules</h3>
            <div class="text-xs text-base-content/50 italic">No constraints applied.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})
</script>
