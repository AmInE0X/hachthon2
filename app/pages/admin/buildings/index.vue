<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Buildings & Infrastructure</h1>
      <button class="btn btn-primary" onclick="addModal.showModal()">+ Add Building</button>
    </div>

    <!-- Stats -->
    <div class="stats shadow mb-8 w-full border border-base-200">
      <div class="stat text-center">
        <div class="stat-title text-base-content/60 font-semibold tracking-wider">TOTAL BUILDINGS</div>
        <div class="stat-value text-primary mt-2">13</div>
      </div>
      <div class="stat text-center">
        <div class="stat-title text-base-content/60 font-semibold tracking-wider">ACTIVE ROOMS</div>
        <div class="stat-value text-secondary mt-2">148</div>
      </div>
      <div class="stat text-center">
        <div class="stat-title text-base-content/60 font-semibold tracking-wider">TOTAL CAPACITY</div>
        <div class="stat-value text-accent mt-2">8,250</div>
      </div>
    </div>

    <div class="overflow-x-auto bg-base-100 shadow-md rounded-box border border-base-200">
      <table class="table w-full">
        <!-- head -->
        <thead class="bg-base-200 text-base-content">
          <tr>
            <th></th>
            <th>Building Name</th>
            <th>Location</th>
            <th>Rooms</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <!-- Sample Rows for MVP Visual -->
          <tr class="hover">
            <th>1</th>
            <td class="font-bold flex items-center gap-3">
              <div class="avatar placeholder">
                <div class="bg-primary/20 text-primary rounded w-10 h-10">
                  <span class="font-bold">TE</span>
                </div>
              </div>
              Tesla Engineering Hall
            </td>
            <td>North Campus</td>
            <td>
              <div class="flex gap-1 flex-wrap">
                <div class="badge badge-ghost">Amphi: 2</div>
                <div class="badge badge-ghost">Class: 18</div>
                <div class="badge badge-ghost">Lab: 4</div>
              </div>
            </td>
            <td>
              <button class="btn btn-ghost btn-sm">Edit</button>
            </td>
          </tr>
          <tr class="hover">
            <th>2</th>
            <td class="font-bold flex items-center gap-3">
              <div class="avatar placeholder">
                <div class="bg-secondary/20 text-secondary rounded w-10 h-10">
                  <span class="font-bold">CS</span>
                </div>
              </div>
              Curie Science Center
            </td>
            <td>South Campus</td>
            <td>
              <div class="flex gap-1 flex-wrap">
                <div class="badge badge-ghost">Amphi: 1</div>
                <div class="badge badge-ghost">Class: 12</div>
                <div class="badge badge-ghost">Lab: 8</div>
              </div>
            </td>
            <td>
              <button class="btn btn-ghost btn-sm">Edit</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <dialog id="addModal" class="modal modal-bottom sm:modal-middle">
      <div class="modal-box bg-base-100">
        <form method="dialog">
          <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
        </form>
        <h3 class="font-bold text-lg mb-6">Add New Building</h3>
        
        <div class="space-y-4">
          <div class="form-control">
            <label class="label"><span class="label-text text-xs tracking-widest font-bold uppercase text-primary">Basic Information</span></label>
            <input type="text" placeholder="Building Name" class="input input-bordered w-full" />
          </div>
          <div class="form-control">
            <input type="text" placeholder="Location / Campus" class="input input-bordered w-full" />
          </div>
        </div>

        <div class="modal-action mt-8">
          <form method="dialog" class="flex gap-2 w-full">
            <button class="btn btn-outline flex-1">Discard</button>
            <button class="btn btn-primary flex-1">Register Building</button>
          </form>
        </div>
      </div>
      <form method="dialog" class="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})
</script>
