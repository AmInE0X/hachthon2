<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] min-h-screen">
    <!-- Breadcrumb & Top Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div class="text-xs font-medium text-slate-400 flex items-center gap-2 mb-2">
          <span>Engine</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
          <span class="text-indigo-600">Dashboard</span>
        </div>
        <h1 class="text-4xl font-black text-slate-900 tracking-tight uppercase font-heading">System Overview</h1>
        <p class="text-sm text-slate-500 mt-1 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Status: <span class="font-semibold text-slate-700">High Performance</span> • Academic Term 2024/25
        </p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none gap-2 px-6 shadow-md" @click="navigateTo('/timetable')">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          Generate Schedule
        </button>
        <button class="btn btn-outline border-slate-200 text-slate-600 hover:bg-slate-50 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          Import Data
        </button>
      </div>
    </div>

    <!-- Top Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </div>
        <div>
          <p class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Total Rooms</p>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-bold text-slate-800 tracking-tight">24</span>
            <span class="text-xs font-bold text-emerald-500 flex items-center italic">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 15l-6-6-6 6"/></svg>
              +2
            </span>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 14c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>
        </div>
        <div>
          <p class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Active Teachers</p>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-bold text-slate-800 tracking-tight">45</span>
            <span class="text-xs font-bold text-emerald-500 flex items-center italic">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 15l-6-6-6 6"/></svg>
              +3
            </span>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
        </div>
        <div>
          <p class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Courses Loaded</p>
          <div class="flex items-baseline gap-2 mt-1">
            <span class="text-3xl font-bold text-slate-800 tracking-tight">112</span>
            <span class="text-xs font-bold text-slate-400 italic">— 0</span>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-l-emerald-400 border border-slate-100 flex items-center gap-4">
        <div class="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <div>
          <p class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Last Generation</p>
          <div class="mt-1">
            <span class="text-xl font-bold text-emerald-600 tracking-tight block leading-tight">Success</span>
            <span class="text-[0.65rem] text-slate-400 font-medium italic">2 minutes ago</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Analytics Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <!-- Room Occupancy Chart -->
      <div class="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h3 class="text-xl font-bold text-slate-800">Room Occupancy</h3>
            <p class="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Average daily utilization per category</p>
          </div>
          <div class="flex items-center gap-4 text-[0.65rem] font-bold tracking-widest text-slate-500">
            <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-indigo-600"></span> AMPHI</div>
            <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> CLASS</div>
            <div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-orange-400"></span> LAB</div>
          </div>
        </div>

        <div class="space-y-8">
          <div class="space-y-2">
            <div class="flex justify-between items-center text-xs font-bold uppercase tracking-tight">
              <span class="text-slate-600">Amphi A10 — Tech Hall</span>
              <span class="text-slate-400">88%</span>
            </div>
            <div class="h-3 bg-slate-50 rounded-full overflow-hidden">
              <div class="h-full bg-indigo-600 rounded-full w-[88%]"></div>
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex justify-between items-center text-xs font-bold uppercase tracking-tight">
              <span class="text-slate-600">Room 304 — Humanities</span>
              <span class="text-slate-400">65%</span>
            </div>
            <div class="h-3 bg-slate-50 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-500 rounded-full w-[65%] shadow-sm shadow-emerald-200"></div>
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex justify-between items-center text-xs font-bold uppercase tracking-tight">
              <span class="text-slate-600">Lab B2 — BioScience</span>
              <span class="text-slate-400">92%</span>
            </div>
            <div class="h-3 bg-slate-50 rounded-full overflow-hidden">
              <div class="h-full bg-orange-400 rounded-full w-[92%]"></div>
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex justify-between items-center text-xs font-bold uppercase tracking-tight">
              <span class="text-slate-600">Room 112 — Mathematics</span>
              <span class="text-slate-400">42%</span>
            </div>
            <div class="h-3 bg-slate-50 rounded-full overflow-hidden">
              <div class="h-full bg-emerald-500 rounded-full w-[42%] shadow-sm shadow-emerald-200"></div>
            </div>
          </div>
        </div>

        <button class="w-full py-4 mt-8 border border-slate-100 rounded-2xl text-[0.65rem] font-black uppercase text-indigo-600 tracking-[0.1em] hover:bg-slate-50 transition-colors">
          View Detailed Analytics
        </button>
      </div>

      <!-- Conflict Summary (Radial Chart Simulation) -->
      <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 flex flex-col items-center">
        <h3 class="text-xl font-bold text-slate-800 self-start">Conflict Summary</h3>
        
        <div class="relative w-48 h-48 my-10 flex items-center justify-center">
          <svg class="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" stroke-width="2.5" />
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="60, 100" />
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="25, 100" stroke-dashoffset="-60" />
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="15, 100" stroke-dashoffset="-85" />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="text-4xl font-black text-slate-800 leading-none">28</span>
            <span class="text-[0.6rem] font-black text-slate-400 tracking-[0.1em] uppercase mt-1">Issues</span>
          </div>
        </div>

        <div class="w-full space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              <span class="text-xs font-bold text-slate-700 uppercase tracking-tight">Critical Errors</span>
            </div>
            <span class="text-sm font-black text-slate-900">04</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span class="text-xs font-bold text-slate-700 uppercase tracking-tight">Soft Warnings</span>
            </div>
            <span class="text-sm font-black text-slate-900">12</span>
          </div>
          <div class="flex items-center justify-between border-t border-slate-50 pt-4">
            <div class="flex items-center gap-3">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span class="text-xs font-bold text-slate-700 uppercase tracking-tight">Resolved</span>
            </div>
            <span class="text-sm font-black text-slate-900">12</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Row: Activity & Action Cards -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
      <!-- Activity Feed -->
      <div class="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 space-y-8">
        <h3 class="text-xl font-bold text-slate-800">Recent Activity</h3>
        
        <div class="space-y-8 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-slate-50 before:h-full">
          <div class="relative flex gap-6 group">
            <div class="w-10 h-10 shrink-0 rounded-full bg-emerald-500 text-white flex items-center justify-center z-10 shadow-lg shadow-emerald-100">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3m10-10h-3M5 12H2m15.66-6.66l-2.12 2.12M6.46 17.54l-2.12 2.12m13.2-2.12l2.12 2.12M6.46 6.46l2.12 2.12"/></svg>
            </div>
            <div>
              <p class="text-[0.7rem] font-bold text-slate-400 uppercase tracking-widest mb-1 italic">2M AGO</p>
              <h4 class="text-sm font-bold text-slate-800">Schedule Generated</h4>
              <p class="text-xs font-medium text-slate-500">Full optimization pass complete</p>
            </div>
          </div>

          <div class="relative flex gap-6 group">
            <div class="w-10 h-10 shrink-0 rounded-full bg-indigo-600 text-white flex items-center justify-center z-10 shadow-lg shadow-indigo-100">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </div>
            <div>
              <p class="text-[0.7rem] font-bold text-slate-400 uppercase tracking-widest mb-1 italic">15M AGO</p>
              <h4 class="text-sm font-bold text-slate-800">Resolved Room Conflict</h4>
              <p class="text-xs font-medium text-slate-500">Manual override for Prof. Aris</p>
            </div>
          </div>

          <div class="relative flex gap-6 group">
            <div class="w-10 h-10 shrink-0 rounded-full bg-orange-400 text-white flex items-center justify-center z-10 shadow-lg shadow-orange-100">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <div>
              <p class="text-[0.7rem] font-bold text-slate-400 uppercase tracking-widest mb-1 italic">1H AGO</p>
              <h4 class="text-sm font-bold text-slate-800">Capacity Warning</h4>
              <p class="text-xs font-medium text-slate-500">Amphi A10 exceeds 90% load</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Footer Cards -->
      <div class="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div class="bg-[#334155] rounded-[2rem] p-10 flex flex-col justify-between relative overflow-hidden group border border-slate-600 transition-all hover:bg-slate-700">
          <div class="absolute -right-4 -bottom-4 opacity-10 rotate-12 transition-transform group-hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-48 h-48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div>
            <h3 class="text-3xl font-black text-white italic tracking-tighter mb-2">Conflicts Panel</h3>
            <p class="text-sm text-slate-300 font-medium">You have 4 critical room collisions to address.</p>
          </div>
          <button class="btn bg-white hover:bg-slate-200 text-slate-800 border-none font-black uppercase text-[0.65rem] tracking-[0.1em] px-8 py-4 h-auto w-fit mt-8 rounded-xl shadow-lg" @click="navigateTo('/conflicts')">
            View Conflicts
          </button>
        </div>

        <div class="bg-indigo-50 border border-indigo-100 rounded-[2rem] p-10 flex flex-col justify-between relative overflow-hidden group hover:ring-2 hover:ring-indigo-100 transition-all">
          <div class="absolute -right-12 -bottom-4 opacity-10 transition-transform group-hover:-translate-y-2">
            <div class="bg-white w-56 h-72 rounded-2xl shadow-2xl flex items-center justify-center p-8">
               <span class="text-7xl font-black text-indigo-100 tracking-tighter uppercase italic">PDF</span>
            </div>
          </div>
          <div>
            <h3 class="text-3xl font-black text-indigo-900 italic tracking-tighter mb-2">Export Engine</h3>
            <p class="text-sm text-indigo-400 font-medium">Generate PDF or CSV reports for all departments.</p>
          </div>
          <button class="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none font-black uppercase text-[0.65rem] tracking-[0.1em] px-8 py-4 h-auto w-fit mt-8 rounded-xl shadow-lg shadow-indigo-100" @click="navigateTo('/exports')">
            Export PDF
          </button>
        </div>
      </div>
    </div>

    <!-- Power Label Footer -->
    <div class="text-center pb-8">
      <p class="text-[0.6rem] font-black text-slate-300 uppercase tracking-[0.3em]">Powered by ChronoGrid Neural Engine v2.4</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { definePageMeta, navigateTo } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})
</script>

<style scoped>
.font-heading {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
</style>
