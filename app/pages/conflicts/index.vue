<template>
  <div class="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans pb-12">
    <header class="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <div class="relative w-96">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input type="text" placeholder="Search conflicts or sessions..." class="w-full bg-slate-100 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50" />
      </div>
      <div class="flex items-center gap-4 text-slate-500">
        <button class="hover:text-slate-800"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg></button>
        <button class="hover:text-slate-800"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg></button>
        <div class="w-8 h-8 rounded-full bg-slate-300 overflow-hidden ml-2 border border-slate-200">
          <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" class="w-full h-full object-cover" />
        </div>
      </div>
    </header>

    <div class="max-w-[1100px] mx-auto p-6 lg:p-8 flex flex-col gap-6">
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-red-50/50 rounded-xl p-5 flex items-center gap-4 border border-red-100 border-l-4 border-l-red-600 shadow-sm relative overflow-hidden">
          <div class="bg-red-600 text-white rounded-full p-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div>
            <div class="text-3xl font-bold text-red-700">12</div>
            <div class="text-sm font-medium text-red-900/70">Critical Errors</div>
          </div>
        </div>
        
        <div class="bg-amber-50/50 rounded-xl p-5 flex items-center gap-4 border border-amber-100 border-l-4 border-l-amber-500 shadow-sm">
          <div class="bg-amber-500 text-white rounded-lg p-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div>
            <div class="text-3xl font-bold text-amber-700">28</div>
            <div class="text-sm font-medium text-amber-900/70">Warnings</div>
          </div>
        </div>
        
        <div class="bg-emerald-50/50 rounded-xl p-5 flex items-center gap-4 border border-emerald-100 border-l-4 border-l-emerald-500 shadow-sm">
          <div class="bg-emerald-500 text-white rounded-full p-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
          </div>
          <div>
            <div class="text-3xl font-bold text-emerald-700">142</div>
            <div class="text-sm font-medium text-emerald-900/70">Resolved Today</div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between border-b border-slate-200 pb-2 mt-2">
        <div class="flex gap-8 text-sm font-semibold">
          <button class="text-[#5A57FF] border-b-2 border-[#5A57FF] pb-2 -mb-[9px]">All</button>
          <button class="text-slate-400 hover:text-slate-600 pb-2">Errors</button>
          <button class="text-slate-400 hover:text-slate-600 pb-2">Warnings</button>
          <button class="text-slate-400 hover:text-slate-600 pb-2">Resolved</button>
        </div>
        <div class="text-xs font-bold text-slate-400 tracking-wider">
          SORT BY: RECENT
        </div>
      </div>

      <div class="space-y-6 mt-2">
        
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 flex p-6 relative overflow-hidden">
          <div class="absolute left-0 top-0 w-1.5 h-full bg-red-600"></div>
          
          <div class="w-12 shrink-0 pt-1 flex justify-center">
            <div class="w-7 h-7 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-sm">!</div>
          </div>
          
          <div class="flex-grow">
            <div class="flex items-center gap-3 mb-1">
              <span class="bg-red-50 text-red-600 text-xs font-bold px-2 py-0.5 rounded">ERROR</span>
              <span class="text-xs font-bold tracking-wider text-slate-400">#ROOM_DOUBLE_BOOK</span>
            </div>
            <h2 class="text-xl font-bold text-slate-800 mb-2">Room 402 Double Booking</h2>
            <p class="text-sm text-slate-500 mb-6 w-11/12">Two high-capacity lectures are assigned to the same physical space in the North Wing during the same time window.</p>
            
            <div class="flex flex-wrap gap-4 mb-2">
              <div class="flex items-center gap-3 border border-slate-100 bg-slate-50 rounded-lg py-3 px-4 min-w-[280px]">
                <div class="bg-blue-100 text-blue-600 p-2 rounded text-lg">🎓</div>
                <div>
                  <div class="text-xs font-bold text-[#5A57FF] tracking-wider mb-0.5">ADVANCED PHYSICS</div>
                  <div class="text-xs text-slate-500 font-medium">Prof. Miller • Mon 10:00 - 12:00</div>
                </div>
              </div>
              <div class="flex items-center gap-3 border border-slate-100 bg-slate-50 rounded-lg py-3 px-4 min-w-[280px]">
                <div class="bg-emerald-100 text-emerald-600 p-2 rounded text-lg">📊</div>
                <div>
                  <div class="text-xs font-bold text-emerald-600 tracking-wider mb-0.5">DATA STRUCTURES</div>
                  <div class="text-xs text-slate-500 font-medium">Dr. Aris • Mon 11:00 - 13:00</div>
                </div>
              </div>
            </div>

            <div class="mt-8 border border-indigo-100 bg-indigo-50/30 rounded-xl p-6 relative">
              <h3 class="text-xs font-bold text-[#5A57FF] tracking-wider mb-4 flex items-center gap-2">
                <span class="text-lg">✨</span> OPTIMIZED AI ALTERNATIVES
              </h3>
              
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between shadow-sm">
                  <div>
                    <div class="flex justify-between items-center mb-3">
                      <span class="text-emerald-700 bg-emerald-50 text-[10px] font-bold px-2 py-1 rounded tracking-wide">IDEAL MATCH</span>
                      <span class="text-slate-400 text-xs font-semibold">98% Fit</span>
                    </div>
                    <h4 class="font-bold text-sm text-slate-800 mb-1">Relocate Data Structures</h4>
                    <p class="text-xs text-slate-500 leading-relaxed">Move to Auditorium B (Available). No student commute conflicts.</p>
                  </div>
                  <button class="w-full bg-[#5A57FF] hover:bg-indigo-600 text-white rounded py-2 text-xs font-bold mt-5 transition">Apply Solution</button>
                </div>
                
                <div class="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between shadow-sm">
                  <div>
                    <div class="flex justify-between items-center mb-3">
                      <span class="text-slate-600 bg-slate-100 text-[10px] font-bold px-2 py-1 rounded tracking-wide">TIME SHIFT</span>
                      <span class="text-slate-400 text-xs font-semibold">84% Fit</span>
                    </div>
                    <h4 class="font-bold text-sm text-slate-800 mb-1">Reschedule Physics</h4>
                    <p class="text-xs text-slate-500 leading-relaxed">Shift to 14:00 - 16:00 in Room 402. One faculty minor overlap.</p>
                  </div>
                  <button class="w-full border border-slate-200 text-[#5A57FF] hover:bg-slate-50 rounded py-2 text-xs font-bold mt-5 transition">Apply Solution</button>
                </div>
                
                <div class="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between shadow-sm">
                  <div>
                    <div class="flex justify-between items-center mb-3">
                      <span class="text-slate-600 bg-slate-100 text-[10px] font-bold px-2 py-1 rounded tracking-wide">MULTI-MOVE</span>
                      <span class="text-slate-400 text-xs font-semibold">72% Fit</span>
                    </div>
                    <h4 class="font-bold text-sm text-slate-800 mb-1">Swap Rooms Physics/History</h4>
                    <p class="text-xs text-slate-500 leading-relaxed">Relocates 3 sessions. High administrative effort required.</p>
                  </div>
                  <button class="w-full border border-slate-200 text-[#5A57FF] hover:bg-slate-50 rounded py-2 text-xs font-bold mt-5 transition">Apply Solution</button>
                </div>
              </div>
            </div>
          </div>
          
          <div class="w-44 shrink-0 flex flex-col gap-2 pt-2">
            <button class="bg-[#5A57FF] hover:bg-indigo-600 text-white rounded py-2.5 px-4 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-indigo-200 transition">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" />
              </svg>
              AI Suggest Fix
            </button>
            <button class="bg-indigo-50/50 hover:bg-indigo-100 text-[#5A57FF] rounded py-2.5 px-4 text-sm font-semibold transition">
              View in Grid
            </button>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-slate-100 flex p-6 relative overflow-hidden">
          <div class="absolute left-0 top-0 w-1.5 h-full bg-amber-500"></div>
          
          <div class="w-12 shrink-0 pt-1 flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
          </div>
          
          <div class="flex-grow">
            <div class="flex items-center gap-3 mb-1">
              <span class="bg-amber-50 text-amber-600 text-xs font-bold px-2 py-0.5 rounded">WARNING</span>
              <span class="text-xs font-bold tracking-wider text-slate-400">#FACULTY_OVERLOAD</span>
            </div>
            <h2 class="text-xl font-bold text-slate-800 mb-2">Professor Tanaka Workload Limit</h2>
            <p class="text-sm text-slate-500 mb-6">Scheduled hours exceed the daily contractual limit of 6 contact hours for the Engineering department.</p>
            
            <div class="bg-slate-50 rounded-lg p-4 border border-slate-100 max-w-xl">
              <div class="flex justify-between items-center mb-2">
                <span class="text-xs font-bold text-slate-500">Current Load: 7.5 hrs / 6.0 hrs</span>
                <span class="text-xs font-bold text-amber-600">+1.5 hrs Over</span>
              </div>
              <div class="h-2 w-full bg-slate-200 rounded-full relative">
                <div class="absolute left-0 top-0 h-full bg-amber-500 rounded-full" style="width: 100%;"></div>
              </div>
            </div>
          </div>
          
          <div class="w-44 shrink-0 flex flex-col gap-2 pt-2">
            <button class="bg-[#5A57FF] hover:bg-indigo-600 text-white rounded py-2.5 px-4 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-indigo-200 transition">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" />
              </svg>
              AI Suggest Fix
            </button>
            <button class="bg-indigo-50/50 hover:bg-indigo-100 text-[#5A57FF] rounded py-2.5 px-4 text-sm font-semibold transition">
              View in Grid
            </button>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-sm border border-slate-100 flex p-6 relative overflow-hidden">
          <div class="absolute left-0 top-0 w-1.5 h-full bg-red-600"></div>
          
          <div class="w-12 shrink-0 pt-1 flex justify-center">
             <div class="w-7 h-7 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-sm">!</div>
          </div>
          
          <div class="flex-grow">
            <div class="flex items-center gap-3 mb-1">
              <span class="bg-red-50 text-red-600 text-xs font-bold px-2 py-0.5 rounded">ERROR</span>
              <span class="text-xs font-bold tracking-wider text-slate-400">#PRE_REQUISITE_MISSING</span>
            </div>
            <h2 class="text-xl font-bold text-slate-800 mb-2">Sequence Invalid: Calculus III</h2>
            <p class="text-sm text-slate-500 mb-6">Calculus III Lab is scheduled before the theoretical core component, violating department pedagogical rules.</p>
            
            <div class="flex items-center gap-4">
              <div class="bg-slate-100 text-slate-700 text-sm font-semibold px-4 py-2 rounded-md">
                Lab: Wed 08:00
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div class="bg-[#2D334D] text-white text-sm font-semibold px-4 py-2 rounded-md">
                Core: Wed 14:00
              </div>
            </div>
          </div>
          
          <div class="w-44 shrink-0 flex flex-col gap-2 pt-2">
            <button class="bg-[#5A57FF] hover:bg-indigo-600 text-white rounded py-2.5 px-4 text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-indigo-200 transition">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" />
              </svg>
              AI Suggest Fix
            </button>
            <button class="bg-indigo-50/50 hover:bg-indigo-100 text-[#5A57FF] rounded py-2.5 px-4 text-sm font-semibold transition">
              View in Grid
            </button>
          </div>
        </div>

      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
        <div class="lg:col-span-2 bg-[#2D334D] rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between">
          <div class="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-2xl"></div>
          
          <div class="relative z-10">
            <h2 class="text-3xl font-extrabold text-white mb-4 leading-tight w-3/4">Conflict Resolution Intelligence</h2>
            <p class="text-slate-300 text-sm mb-8 leading-relaxed w-5/6">
              ChronoGrid AI monitors thousands of variables in real-time. By resolving these conflicts, you increase overall student satisfaction scores by an estimated 14%.
            </p>
          </div>
          
          <div class="flex gap-4 relative z-10">
            <button class="bg-[#5A57FF] hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-lg flex items-center gap-2 transition">
               <span class="text-lg">✨</span> Resolve All Minor Warnings
            </button>
            <button class="bg-transparent border border-slate-500 hover:border-slate-400 text-white font-semibold py-3 px-6 rounded-lg transition">
              Download Report
            </button>
          </div>
        </div>

        <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col">
          <h3 class="text-lg font-bold text-slate-800 mb-6">Department Health</h3>
          
          <div class="space-y-5 flex-grow">
            <div>
              <div class="flex justify-between items-end mb-2">
                <span class="text-xs font-bold text-slate-600 tracking-wider">NATURAL SCIENCES</span>
                <span class="text-xs font-bold text-emerald-500">92%</span>
              </div>
              <div class="h-1 w-full bg-slate-100 rounded-full">
                <div class="h-full bg-emerald-500 rounded-full" style="width: 92%"></div>
              </div>
            </div>
            
            <div>
              <div class="flex justify-between items-end mb-2">
                <span class="text-xs font-bold text-slate-600 tracking-wider">ENGINEERING</span>
                <span class="text-xs font-bold text-amber-500">68%</span>
              </div>
              <div class="h-1 w-full bg-slate-100 rounded-full">
                <div class="h-full bg-amber-500 rounded-full" style="width: 68%"></div>
              </div>
            </div>
            
            <div>
              <div class="flex justify-between items-end mb-2">
                <span class="text-xs font-bold text-slate-600 tracking-wider">ARTS & MEDIA</span>
                <span class="text-xs font-bold text-emerald-500">98%</span>
              </div>
              <div class="h-1 w-full bg-slate-100 rounded-full">
                <div class="h-full bg-emerald-500 rounded-full" style="width: 98%"></div>
              </div>
            </div>
            
            <div>
              <div class="flex justify-between items-end mb-2">
                <span class="text-xs font-bold text-slate-600 tracking-wider">BUSINESS SCHOOL</span>
                <span class="text-xs font-bold text-red-500">42%</span>
              </div>
              <div class="h-1 w-full bg-slate-100 rounded-full">
                <div class="h-full bg-red-500 rounded-full" style="width: 42%"></div>
              </div>
            </div>
          </div>
          
          <button class="w-full text-center text-[#5A57FF] text-xs font-bold tracking-wider mt-6 pt-4 border-t border-slate-100 hover:text-indigo-800 transition">
            VIEW DETAILED AUDIT
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
// This layout matches exactly the visual state of the provided photo.
// The hardcoded logic has been mapped directly to the template to ensure the visual output is flawless.
import { definePageMeta } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})
</script>

<style scoped>
/* Scoped styles kept minimal, utilizing Tailwind utility classes for precision. */
</style>