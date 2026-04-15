<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] min-h-screen">
    <!-- Top Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 class="text-4xl font-black text-slate-900 tracking-tight font-heading">Curriculum Inventory</h1>
        <p class="text-sm text-slate-500 mt-1">Manage academic loads, session distribution, and faculty assignments.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="btn bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm gap-2 px-5 rounded-lg font-bold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          Export CSV
        </button>
        <button class="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none gap-2 px-6 shadow-md rounded-lg font-bold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Create Course
        </button>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="flex flex-wrap gap-4 items-center">
      <!-- Level Filter -->
      <div class="bg-white rounded-full border border-slate-200 p-1 flex items-center shadow-sm">
        <span class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest pl-4 pr-3">Level</span>
        <div class="flex gap-1 pr-1">
          <button class="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-600">All</button>
          <button class="px-3 py-1 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-50">L1</button>
          <button class="px-3 py-1 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-50">L2</button>
          <button class="px-3 py-1 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-50">L3</button>
          <button class="px-3 py-1 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-50">M1</button>
        </div>
      </div>
      <!-- Status Filter -->
      <div class="bg-white rounded-full border border-slate-200 p-1 flex items-center shadow-sm">
        <span class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest pl-4 pr-3">Status</span>
        <div class="flex gap-2 pr-3 py-1 items-center">
          <button class="flex items-center gap-1.5 px-2 text-xs font-bold text-slate-700 hover:text-indigo-600 transition-colors">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span> Complete
          </button>
          <button class="flex items-center gap-1.5 px-2 text-xs font-bold text-slate-700 hover:text-indigo-600 transition-colors">
            <span class="w-2 h-2 rounded-full bg-orange-400"></span> Partial
          </button>
        </div>
      </div>
    </div>

    <!-- Main List Container -->
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden border-[#f1f5f9]">
      <!-- Header Row -->
      <div class="grid grid-cols-12 gap-4 px-6 py-4 bg-[#f8fafc] border-b border-slate-100 text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">
        <div class="col-span-2 pl-4">Code</div>
        <div class="col-span-3">Course Name</div>
        <div class="col-span-1 text-center">Level</div>
        <div class="col-span-3 text-center">Sessions (H)</div>
        <div class="col-span-2 text-center">Staffing</div>
        <div class="col-span-1 text-center">Actions</div>
      </div>

      <!-- Row 1: Collapsed State -->
      <div class="grid grid-cols-12 gap-4 px-6 py-6 border-b border-slate-50 items-center hover:bg-slate-50 transition-colors relative">
        <div class="absolute left-0 top-6 bottom-6 w-1 rounded-r bg-emerald-500"></div>
        <div class="col-span-2 pl-4 font-bold text-sm tracking-tight text-indigo-600">CS-302</div>
        <div class="col-span-3">
          <p class="font-bold text-slate-800 text-sm tracking-tight">Advanced Data Structures</p>
          <p class="text-[0.65rem] font-bold uppercase text-slate-400 tracking-wider">Computer Science</p>
        </div>
        <div class="col-span-1 flex justify-center">
          <span class="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-bold">L3</span>
        </div>
        <div class="col-span-3 flex justify-between gap-2 max-w-xs mx-auto w-full">
          <!-- LEC Segment -->
          <div class="flex flex-col items-center">
            <span class="text-[0.65rem] font-bold text-slate-400 uppercase mb-1">LEC</span>
            <div class="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm w-20">
              <button class="px-2 text-slate-400 hover:text-slate-600">−</button>
              <span class="flex-1 text-center text-xs font-bold text-slate-700 py-1.5">24</span>
              <button class="px-2 text-slate-400 hover:text-slate-600">+</button>
            </div>
          </div>
          <!-- TD Segment -->
          <div class="flex flex-col items-center">
            <span class="text-[0.65rem] font-bold text-slate-400 uppercase mb-1">TD</span>
            <div class="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm w-20">
              <button class="px-2 text-slate-400 hover:text-slate-600">−</button>
              <span class="flex-1 text-center text-xs font-bold text-slate-700 py-1.5">18</span>
              <button class="px-2 text-slate-400 hover:text-slate-600">+</button>
            </div>
          </div>
          <!-- TP Segment -->
          <div class="flex flex-col items-center">
            <span class="text-[0.65rem] font-bold text-slate-400 uppercase mb-1">TP</span>
            <div class="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm w-20">
              <button class="px-2 text-slate-400 hover:text-slate-600">−</button>
              <span class="flex-1 text-center text-xs font-bold text-slate-700 py-1.5">36</span>
              <button class="px-2 text-slate-400 hover:text-slate-600">+</button>
            </div>
          </div>
        </div>
        <div class="col-span-2 flex justify-center mt-3">
          <div class="flex -space-x-2">
             <div class="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs font-bold bg-[url('https://i.pravatar.cc/100?img=11')] bg-cover"></div>
             <div class="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs font-bold bg-[url('https://i.pravatar.cc/100?img=12')] bg-cover"></div>
             <div class="w-8 h-8 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center text-slate-500 text-[0.65rem] font-bold">+4</div>
          </div>
        </div>
        <div class="col-span-1 flex justify-center gap-2 mt-3 cursor-pointer">
          <span class="w-8 h-8 flex items-center justify-center"></span> <!-- Spacer for alignment with expanded -->
        </div>
      </div>

      <!-- Row 2: Expanded State -->
      <div class="border-b border-slate-50 pb-8">
        <div class="grid grid-cols-12 gap-4 px-6 py-6 items-center bg-white relative">
          <div class="absolute left-0 top-6 bottom-6 w-1 rounded-r bg-orange-400"></div>
          <div class="col-span-2 pl-4 font-bold text-sm tracking-tight text-indigo-600">MATH-101</div>
          <div class="col-span-3">
            <p class="font-bold text-slate-800 text-sm tracking-tight">Calculus & Algebra</p>
            <p class="text-[0.65rem] font-bold uppercase text-slate-400 tracking-wider">Mathematics</p>
          </div>
          <div class="col-span-1 flex justify-center">
            <span class="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-bold">L1</span>
          </div>
          <div class="col-span-3 flex justify-between gap-2 max-w-xs mx-auto w-full">
            <div class="flex flex-col items-center">
              <span class="text-[0.65rem] font-bold text-slate-400 uppercase mb-1">LEC</span>
              <div class="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm w-20">
                <button class="px-2 text-slate-400 hover:text-slate-600">−</button>
                <span class="flex-1 text-center text-xs font-bold text-slate-700 py-1.5">32</span>
                <button class="px-2 text-slate-400 hover:text-slate-600">+</button>
              </div>
            </div>
            <div class="flex flex-col items-center">
              <span class="text-[0.65rem] font-bold text-slate-400 uppercase mb-1">TD</span>
              <div class="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm w-20">
                <button class="px-2 text-slate-400 hover:text-slate-600">−</button>
                <span class="flex-1 text-center text-xs font-bold text-slate-700 py-1.5">48</span>
                <button class="px-2 text-slate-400 hover:text-slate-600">+</button>
              </div>
            </div>
            <div class="flex flex-col items-center">
              <span class="text-[0.65rem] font-bold text-slate-400 uppercase mb-1 line-through opacity-50">TP</span>
              <div class="flex items-center bg-slate-50 border border-slate-100 rounded-lg shadow-sm w-20 opacity-50">
                <button class="px-2 text-slate-300">−</button>
                <span class="flex-1 text-center text-xs font-bold text-slate-400 py-1.5">0</span>
                <button class="px-2 text-slate-300">+</button>
              </div>
            </div>
          </div>
          <div class="col-span-2 flex justify-center mt-3 relative">
            <div class="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs font-bold relative bg-[url('https://i.pravatar.cc/100?img=5')] bg-cover">
              <div class="absolute -right-2 -bottom-1 w-4 h-4 bg-red-100 rounded text-red-500 flex items-center justify-center shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              </div>
            </div>
          </div>
          <div class="col-span-1 flex justify-center gap-2 mt-3 cursor-pointer items-center">
            <div class="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"></path></svg>
            </div>
            <div class="w-8 h-8 text-slate-400 hover:text-indigo-600 flex items-center justify-center transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </div>
          </div>
        </div>

        <!-- Expanded Payload Area -->
        <div class="px-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <!-- Lecture Assignments -->
          <div>
            <h4 class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest mb-4">Lecture Assignments</h4>
            <div class="flex items-center justify-between p-3 border border-slate-100 rounded-xl shadow-sm bg-white mb-3">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs bg-[url('https://i.pravatar.cc/100?img=5')] bg-cover"></div>
                <span class="font-bold text-sm text-slate-800 tracking-tight">Dr. Sarah Higgins</span>
              </div>
              <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[0.6rem] font-bold uppercase tracking-wider">Confirmed</span>
            </div>
            <button class="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5c-2.2 0-4 1.8-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
              Assign Auxiliary
            </button>
          </div>

          <!-- TD Groups -->
          <div>
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Tutorial Group Distribution (TD)</h4>
              <span class="text-[0.65rem] font-bold tracking-widest text-orange-500">3 of 8 Groups Unassigned</span>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 flex-wrap">
              <div class="bg-indigo-50/50 rounded-xl p-3 flex flex-col justify-between items-start gap-1 cursor-pointer">
                <span class="text-xs font-bold text-slate-800">Group A (Mon 09:00)</span>
                <div class="flex items-center text-xs font-bold text-indigo-600 gap-1 mt-1 w-full justify-between">
                  Prof. Higgins
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg>
                </div>
              </div>
              <div class="bg-indigo-50/50 rounded-xl p-3 flex flex-col justify-between items-start gap-1 cursor-pointer">
                <span class="text-xs font-bold text-slate-800">Group B (Mon 11:00)</span>
                <div class="flex items-center text-xs font-bold text-indigo-600 gap-1 mt-1 w-full justify-between">
                  Prof. Higgins
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg>
                </div>
              </div>
              <div class="bg-red-50/20 border border-dashed border-red-200 rounded-xl p-3 flex flex-col justify-between items-start gap-1 cursor-pointer">
                <span class="text-xs font-bold text-red-700">Group C (Tue 14:00)</span>
                <div class="flex items-center text-xs font-bold text-red-500 italic gap-1 mt-1 w-full justify-between">
                  Unassigned
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3 text-red-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg>
                </div>
              </div>
              <div class="bg-red-50/20 border border-dashed border-red-200 rounded-xl p-3 flex flex-col justify-between items-start gap-1 cursor-pointer">
                <span class="text-xs font-bold text-red-700">Group D (Tue 16:00)</span>
                <div class="flex items-center text-xs font-bold text-red-500 italic gap-1 mt-1 w-full justify-between">
                  Unassigned
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3 text-red-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 3: Collapsed State -->
      <div class="grid grid-cols-12 gap-4 px-6 py-6 items-center hover:bg-slate-50 transition-colors relative">
        <div class="absolute left-0 top-6 bottom-6 w-1 rounded-r bg-red-500"></div>
        <div class="col-span-2 pl-4 font-bold text-sm tracking-tight text-indigo-600">BIO-440</div>
        <div class="col-span-3">
          <p class="font-bold text-slate-800 text-sm tracking-tight">Genomic Sequencing Lab</p>
          <p class="text-[0.65rem] font-bold uppercase text-slate-400 tracking-wider">Biology</p>
        </div>
        <div class="col-span-1 flex justify-center">
          <span class="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-bold">M1</span>
        </div>
        <div class="col-span-3 flex justify-between gap-2 max-w-xs mx-auto w-full">
          <div class="flex flex-col items-center">
            <span class="text-[0.65rem] font-bold text-slate-400 uppercase mb-1">LEC</span>
            <div class="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm w-20">
              <button class="px-2 text-slate-400 hover:text-slate-600">−</button>
              <span class="flex-1 text-center text-xs font-bold text-slate-700 py-1.5">12</span>
              <button class="px-2 text-slate-400 hover:text-slate-600">+</button>
            </div>
          </div>
          <div class="flex flex-col items-center">
            <span class="text-[0.65rem] font-bold opacity-30 text-slate-400 uppercase mb-1 line-through">TD</span>
            <div class="flex items-center bg-slate-50 border border-slate-100 rounded-lg shadow-sm w-20 opacity-40">
              <button class="px-2 text-slate-300">−</button>
              <span class="flex-1 text-center text-xs font-bold text-slate-400 py-1.5">0</span>
              <button class="px-2 text-slate-300">+</button>
            </div>
          </div>
          <div class="flex flex-col items-center">
            <span class="text-[0.65rem] font-bold text-slate-400 uppercase mb-1">TP</span>
            <div class="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm w-20">
              <button class="px-2 text-slate-400 hover:text-slate-600">−</button>
              <span class="flex-1 text-center text-xs font-bold text-slate-700 py-1.5">54</span>
              <button class="px-2 text-slate-400 hover:text-slate-600">+</button>
            </div>
          </div>
        </div>
        <div class="col-span-2 flex justify-center mt-3">
          <div class="flex items-center gap-1.5 text-xs font-bold text-red-500 uppercase tracking-wider">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>
            <span class="leading-none text-[0.65rem]">No<br/>Staff</span>
          </div>
        </div>
        <div class="col-span-1 flex justify-center mt-3 cursor-pointer">
        </div>
      </div>

      <!-- Pagination Footer -->
      <div class="flex justify-between items-center px-6 py-4 border-t border-slate-100 bg-white">
        <span class="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">Showing 3 of 42 Course Units</span>
        <div class="join border border-slate-200 rounded-lg shadow-sm">
          <button class="join-item btn btn-sm bg-white hover:bg-slate-50 border-none text-slate-400 border-r border-slate-100 px-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button class="join-item btn btn-sm bg-indigo-50 border-none text-indigo-600 font-bold hover:bg-indigo-100">1</button>
          <button class="join-item btn btn-sm bg-white border-none text-slate-600 font-bold hover:bg-slate-50">2</button>
          <button class="join-item btn btn-sm bg-white border-none text-slate-600 font-bold hover:bg-slate-50">3</button>
          <button class="join-item btn btn-sm bg-white hover:bg-slate-50 border-none text-slate-400 px-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom Stats Row -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
      <!-- Coverage -->
      <div class="bg-[#312e81] rounded-2xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden text-white border border-[#1e1b4b]">
        <p class="text-[0.65rem] font-bold text-indigo-200 uppercase tracking-widest relative z-10">Global Coverage</p>
        <div class="relative z-10 mt-3">
          <span class="text-4xl font-black tracking-tight">84%</span>
          <div class="w-full h-1.5 bg-indigo-900 rounded-full mt-4 overflow-hidden shadow-inner">
            <div class="h-full bg-indigo-400 w-[84%] rounded-full relative shadow-sm"></div>
          </div>
        </div>
        <div class="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-4 translate-y-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
        </div>
      </div>
      
      <!-- Unstaffed -->
      <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between gap-4">
        <div class="w-8 h-8 flex items-center justify-center text-orange-500 bg-orange-50 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <h4 class="font-bold text-slate-800 text-sm">Unstaffed Hours</h4>
        <div class="flex justify-between items-baseline">
          <span class="text-3xl font-black text-slate-900 tracking-tight">128.5</span>
          <span class="text-[0.65rem] font-bold uppercase tracking-widest text-slate-400">Weekly</span>
        </div>
      </div>

      <!-- Active Faculty -->
      <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex flex-col justify-between gap-4">
        <div class="w-8 h-8 flex items-center justify-center text-indigo-600 bg-indigo-50 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5c-2.2 0-4 1.8-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
        </div>
        <h4 class="font-bold text-slate-800 text-sm">Active Faculty</h4>
        <div class="flex justify-between items-baseline">
          <span class="text-3xl font-black text-slate-900 tracking-tight">124</span>
          <span class="text-xs font-bold text-emerald-500 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
            +3%
          </span>
        </div>
      </div>

      <!-- Auto Solver -->
      <div class="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow cursor-pointer">
        <div class="w-12 h-12 flex items-center shrink-0 justify-center text-indigo-600 bg-indigo-50 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </div>
        <div>
          <h4 class="font-bold text-slate-800 text-sm">Auto-Balancer</h4>
          <span class="text-[0.6rem] font-bold uppercase tracking-widest text-slate-400 mt-0.5 block">Run Load Solver</span>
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
