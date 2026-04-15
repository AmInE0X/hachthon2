<template>
  <div class="p-8 space-y-8 bg-[#f8fafc] dark:bg-slate-950 min-h-screen">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 class="text-4xl font-black text-slate-900 dark:text-white tracking-tight font-heading uppercase">Data Management</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400 dark:text-slate-400 mt-1">Populate your academic ecosystem with teachers, courses, and structures.</p>
      </div>
    </div>

    <!-- Mode Selector (Tabs) -->
    <div class="bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 inline-flex gap-1 overflow-x-auto max-w-full">
      <button 
        v-for="mode in modes" 
        :key="mode.id"
        @click="activeMode = mode.id"
        class="px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap"
        :class="activeMode === mode.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:bg-slate-50 dark:bg-slate-800 dark:bg-slate-800'"
      >
        <div v-html="mode.icon" class="w-4 h-4"></div>
        {{ mode.label }}
      </button>
    </div>

    <!-- Main Content Area -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Form Card -->
      <div class="lg:col-span-12 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 dark:border-slate-800 p-8">
        <div class="flex items-center gap-4 mb-8">
          <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600">
             <div v-html="getActiveModeIcon" class="w-6 h-6"></div>
          </div>
          <div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white dark:text-white tracking-tight">Create New {{ modes.find(m => m.id === activeMode)?.label }}</h2>
            <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Fill in the details below to register a new entity</p>
          </div>
        </div>

        <!-- Faculty (Department) Form -->
        <form v-if="activeMode === 'faculty'" @submit.prevent="submitFaculty" class="grid grid-cols-1 md:grid-cols-2 gap-6 scale-up">
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Department Name</label>
            <input v-model="facultyForm.name" type="text" placeholder="e.g. Computer Science" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all font-bold placeholder:text-slate-300 text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Unique Code</label>
            <input v-model="facultyForm.code" type="text" placeholder="e.g. CS" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all font-bold placeholder:text-slate-300 uppercase text-slate-900 dark:text-white" required />
          </div>
          <div v-if="formError" class="md:col-span-full bg-red-50 dark:bg-slate-800 border border-red-100 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </div>
            <p class="text-xs font-black text-red-700 tracking-tight">{{ formError }}</p>
          </div>

          <div class="md:col-span-2 pt-4">
            <button type="submit" :disabled="loading" class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2">
               <span v-if="loading" class="loading loading-spinner loading-xs"></span>
               {{ loading ? 'SAVING...' : 'REGISTER FACULTY' }}
            </button>
          </div>
        </form>

        <!-- Level Form -->
        <form v-else-if="activeMode === 'level'" @submit.prevent="submitLevel" class="grid grid-cols-1 md:grid-cols-2 gap-6 scale-up">
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Level Name</label>
            <input v-model="levelForm.name" type="text" placeholder="e.g. L1, Master 1" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Department</label>
            <select v-model="levelForm.department_id" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl font-bold transition-all focus:ring-4 focus:ring-indigo-50 text-slate-900 dark:text-white" required>
                <option value="" disabled>Select Department</option>
                <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
            </select>
          </div>
          <div v-if="formError" class="md:col-span-full bg-red-50 dark:bg-slate-800 border border-red-100 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </div>
            <p class="text-xs font-black text-red-700 tracking-tight">{{ formError }}</p>
          </div>

          <div class="md:col-span-2 pt-4">
            <button type="submit" :disabled="loading" class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2">
               <span v-if="loading" class="loading loading-spinner loading-xs"></span>
               {{ loading ? 'SAVING...' : 'REGISTER LEVEL' }}
            </button>
          </div>
        </form>

        <!-- Student (Group) Form -->
        <form v-else-if="activeMode === 'student'" @submit.prevent="submitGroup" class="grid grid-cols-1 md:grid-cols-3 gap-6 scale-up">
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Group Name</label>
             <input v-model="groupForm.name" type="text" placeholder="e.g. CS-L3-G1" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Academic Level</label>
             <select v-model="groupForm.level_id" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required>
               <option disabled value="">Select Level</option>
               <option v-for="l in levels" :key="l.id" :value="l.id">{{ l.name }}</option>
             </select>
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Headcount</label>
             <input v-model.number="groupForm.headcount" type="number" placeholder="0" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="md:col-span-3 pt-4">
            <button type="submit" :disabled="loading" class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2">
               <span v-if="loading" class="loading loading-spinner loading-xs"></span>
               {{ loading ? 'SAVING...' : 'REGISTER STUDENT GROUP' }}
            </button>
          </div>
        </form>

        <!-- Teacher Form -->
        <form v-else-if="activeMode === 'teacher'" @submit.prevent="submitTeacher" class="grid grid-cols-1 md:grid-cols-2 gap-6 scale-up">
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
             <input v-model="teacherForm.full_name" type="text" placeholder="Dr. Jane Doe" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Email Address</label>
             <input v-model="teacherForm.email" type="email" placeholder="jane@univ.edu" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Department</label>
             <select v-model="teacherForm.department_id" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required>
                <option disabled value="">Select Faculty</option>
                <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
             </select>
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Max Hours / Week</label>
             <input v-model.number="teacherForm.max_hours_per_week" type="number" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="md:col-span-2 space-y-3">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Assign Primary Subjects</label>
             <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 dark:border-slate-800 max-h-[200px] overflow-y-auto">
                <label v-for="course in courses" :key="course.id" class="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl cursor-pointer hover:border-indigo-200 transition-all group">
                   <input type="checkbox" :value="course.id" v-model="teacherForm.courseIds" class="checkbox checkbox-xs checkbox-primary rounded-md border-slate-300" />
                   <div class="min-w-0">
                      <p class="text-[0.65rem] font-black text-slate-800 dark:text-white dark:text-white truncate">{{ course.name }}</p>
                      <p class="text-[0.5rem] font-bold text-slate-400 uppercase tracking-widest">{{ course.code }}</p>
                   </div>
                </label>
             </div>
             <p class="text-[0.6rem] text-slate-400 font-medium italic">Selecting subjects will automatically assign this professor to all groups in those course levels.</p>
          </div>

          <div v-if="formError" class="md:col-span-full bg-red-50 dark:bg-slate-800 border border-red-100 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </div>
            <p class="text-xs font-black text-red-700 tracking-tight">{{ formError }}</p>
          </div>

          <div class="md:col-span-2 pt-4">
            <button type="submit" :disabled="loading" class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2">
               <span v-if="loading" class="loading loading-spinner loading-xs"></span>
               {{ loading ? 'SAVING...' : 'REGISTER TEACHER' }}
            </button>
          </div>
        </form>

        <!-- Course Form -->
        <form v-else-if="activeMode === 'course'" @submit.prevent="submitCourse" class="grid grid-cols-1 md:grid-cols-3 gap-6 scale-up">
          <div class="md:col-span-2 space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Course Name</label>
             <input v-model="courseForm.name" type="text" placeholder="Advanced Quantum Mechanics" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Course Code</label>
             <input v-model="courseForm.code" type="text" placeholder="QM-302" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 transition-all font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Department</label>
             <select v-model="courseForm.department_id" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl font-bold transition-all focus:ring-4 focus:ring-indigo-50 text-slate-900 dark:text-white" required>
                <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
             </select>
          </div>
          <div class="space-y-2">
             <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Level</label>
             <select v-model="courseForm.level_id" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl font-bold transition-all focus:ring-4 focus:ring-indigo-50 text-slate-900 dark:text-white" required>
                <option v-for="l in levels" :key="l.id" :value="l.id">{{ l.name }}</option>
             </select>
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div class="space-y-2">
               <label class="text-[0.65rem] font-black text-slate-400 uppercase block text-center">LEC</label>
               <input v-model.number="courseForm.num_lectures" type="number" class="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl text-center font-bold text-slate-900 dark:text-white" />
            </div>
            <div class="space-y-2">
               <label class="text-[0.65rem] font-black text-slate-400 uppercase block text-center">TD</label>
               <input v-model.number="courseForm.num_td" type="number" class="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl text-center font-bold text-slate-900 dark:text-white" />
            </div>
            <div class="space-y-2">
               <label class="text-[0.65rem] font-black text-slate-400 uppercase block text-center">TP</label>
               <input v-model.number="courseForm.num_tp" type="number" class="w-full p-3 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl text-center font-bold text-slate-900 dark:text-white" />
            </div>
          </div>
          <div class="md:col-span-3 pt-4">
            <button type="submit" :disabled="loading" class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2">
               <span v-if="loading" class="loading loading-spinner loading-xs"></span>
               {{ loading ? 'SAVING...' : 'REGISTER COURSE' }}
            </button>
          </div>
        </form>

        <!-- Building Form -->
        <form v-else-if="activeMode === 'building'" @submit.prevent="submitBuilding" class="grid grid-cols-1 md:grid-cols-2 gap-6 scale-up">
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Building Name</label>
            <input v-model="buildingForm.name" type="text" placeholder="e.g. Science Wing, Block A" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Location / Campus</label>
            <input v-model="buildingForm.location" type="text" placeholder="e.g. North Campus" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 font-bold text-slate-900 dark:text-white" />
          </div>
          <div v-if="formError" class="md:col-span-full bg-red-50 dark:bg-slate-800 border border-red-100 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </div>
            <p class="text-xs font-black text-red-700 tracking-tight">{{ formError }}</p>
          </div>

          <div class="md:col-span-2 pt-4">
            <button type="submit" :disabled="loading" class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs">
               <span v-if="loading" class="loading loading-spinner loading-xs"></span>
               {{ loading ? 'SAVING...' : 'REGISTER BUILDING' }}
            </button>
          </div>
        </form>

        <!-- Room Form -->
        <form v-else-if="activeMode === 'room'" @submit.prevent="submitRoom" class="grid grid-cols-1 md:grid-cols-2 gap-6 scale-up">
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Room Code / Name</label>
            <input v-model="roomForm.code" type="text" placeholder="e.g. R-402, Amphi B" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 font-bold text-slate-900 dark:text-white" required />
          </div>
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Building</label>
            <select v-model="roomForm.building_id" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl font-bold transition-all focus:ring-4 focus:ring-indigo-50 text-slate-900 dark:text-white" required>
                <option value="" disabled>Select Building</option>
                <option v-for="b in buildings" :key="b.id" :value="b.id">{{ b.name }}</option>
            </select>
          </div>
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Room Type</label>
            <select v-model="roomForm.type" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl font-bold transition-all focus:ring-4 focus:ring-indigo-50 text-slate-900 dark:text-white" required>
                <option value="amphitheatre">Amphitheatre (Lecture Hall)</option>
                <option value="classroom">Classroom (Standard)</option>
                <option value="lab">Lab (Technical Room)</option>
            </select>
          </div>
          <div class="space-y-2">
            <label class="text-[0.65rem] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Student Capacity</label>
            <input v-model.number="roomForm.capacity" type="number" class="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 dark:border-slate-800 rounded-xl focus:ring-4 focus:ring-indigo-50 font-bold text-slate-900 dark:text-white" required />
          </div>
          <div v-if="formError" class="md:col-span-full bg-red-50 dark:bg-slate-800 border border-red-100 rounded-2xl p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <div class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </div>
            <p class="text-xs font-black text-red-700 tracking-tight">{{ formError }}</p>
          </div>

          <div class="md:col-span-2 pt-4">
            <button type="submit" :disabled="loading" class="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs">
               <span v-if="loading" class="loading loading-spinner loading-xs"></span>
               {{ loading ? 'SAVING...' : 'REGISTER ROOM' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { definePageMeta, useSupabaseClient } from '#imports'

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth'
})

const supabase = useSupabaseClient()
const loading = ref(false)
const departments = ref<any[]>([])
const levels = ref<any[]>([])
const buildings = ref<any[]>([])
const courses = ref<any[]>([])
const activeMode = ref('faculty')
const formError = ref<string | null>(null)

const modes = [
  { id: 'faculty', label: 'Faculty', icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.58 2.387a.75.75 0 0 1 .84 0l8.25 5.25a.75.75 0 0 1 .156 1.056l-1.5 1.5a.75.75 0 1 1-1.06-1.06l.722-.722L12 4.07 5.012 8.511l.722.722a.75.75 0 1 1-1.06 1.06l-1.5-1.5a.75.75 0 0 1 .156-1.056l8.25-5.25Z" /><path d="M5.027 10.5h13.946l-.75 1.125a.75.75 0 0 1-1.25 0l-1.477-2.214-2.25 3.374a.75.75 0 0 1-1.25 0l-2.25-3.374-2.25 3.374a.75.75 0 0 1-1.25 0L5.027 10.5Z" /><path d="M3.75 12a.75.75 0 0 1 .75.75v6.75h15V12.75a.75.75 0 0 1 1.5 0v6.75a1.5 1.5 0 0 1-1.5 1.5H4.5a1.5 1.5 0 0 1-1.5-1.5v-6.75a.75.75 0 0 1 .75-.75Z" /></svg>` },
  { id: 'level', label: 'Level', icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2.25 13.5a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3v6.75a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3v-6.75ZM4.5 9.75a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v.75H4.5v-.75ZM6.75 6a3 3 0 0 1 3-3h4.5a3 3 0 0 1 3 3v.75h-10.5V6Z" clip-rule="evenodd" /></svg>` },
  { id: 'student', label: 'Students', icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122Z" /></svg>` },
  { id: 'teacher', label: 'Teacher', icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.7 2.805a.75.75 0 0 1 .6 0l10.5 4.5a.75.75 0 0 1 0 1.39l-10.5 4.5a.75.75 0 0 1-.6 0L1.2 8.695a.75.75 0 0 1 0-1.39l10.5-4.5Z" /><path d="M18.108 11.649l2.642-1.132v9.233a.75.75 0 0 1-1.5 0v-8.101Z" /><path d="M5.441 12.923A6.75 6.75 0 0 0 12 18a6.75 6.75 0 0 0 6.559-5.077l-5.959 2.554a.75.75 0 0 1-.6 0L5.441 12.923Z" /></svg>` },
  { id: 'course', label: 'Course', icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v14.25a.75.75 0 0 0 1 .707A8.237 8.237 0 0 1 6 18.75c1.995 0 3.823.712 5.25 1.903V4.533ZM12.75 20.653A8.237 8.237 0 0 1 18 18.75c1.116 0 2.16.223 3.111.624a.75.75 0 0 0 .889-.738V4.387a.75.75 0 0 0-.5-.707A9.735 9.735 0 0 0 18 3a9.707 9.707 0 0 0-5.25 1.533v16.12Z" /></svg>` },
  { id: 'building', label: 'Building', icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.006 3.705a.75.75 0 1 0-.512-1.41L6 6.838V3a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75v16.5h-.75a.75.75 0 0 0 0 1.5h19.5a.75.75 0 0 0 0-1.5h-.75V6.302l1.506-1.506a.75.75 0 0 0-1.06-1.06l-1.506 1.505-1.506-1.505-.022-.036Z" /></svg>` },
  { id: 'room', label: 'Room', icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.06l-8.69-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 0 0 1.061 1.06l8.69-8.69Z" /><path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15.75v-3.75a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21.75H5.625c-1.035 0-1.875-.84-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" /></svg>` },
] as const

const getActiveModeIcon = computed(() => {
  const mode = modes.find(m => m.id === activeMode.value)
  return mode ? mode.icon : modes[0].icon
})

// Forms
const facultyForm = ref({ name: '', code: '' })
const levelForm = ref({ name: '', department_id: '' })
const groupForm = ref({ name: '', level_id: '', headcount: null as number | null })
const teacherForm = ref({ full_name: '', email: '', department_id: '', max_hours_per_week: 18, courseIds: [] as string[] })
const courseForm = ref({ 
  name: '', 
  code: '', 
  department_id: '', 
  level_id: '', 
  num_lectures: 1, 
  num_td: 2, 
  num_tp: 0 
})
const buildingForm = ref({ name: '', location: '' })
const roomForm = ref({ building_id: '', code: '', type: 'classroom', capacity: 30 })

async function fetchHelpers() {
  const [dRes, lRes, bRes, cRes] = await Promise.all([
    supabase.from('departments').select('*').order('name'),
    supabase.from('levels').select('*').order('name'),
    supabase.from('buildings').select('*').order('name'),
    supabase.from('courses').select('*').order('name')
  ])
  if (dRes.data) departments.value = dRes.data
  if (lRes.data) levels.value = lRes.data
  if (bRes.data) buildings.value = bRes.data
  if (cRes.data) courses.value = cRes.data
}

onMounted(() => {
  fetchHelpers()
})

async function submitFaculty() {
  formError.value = null
  loading.value = true
  const { error } = await (supabase.from('departments') as any).insert([facultyForm.value])
  loading.value = false
  if (!error) {
    facultyForm.value = { name: '', code: '' }
    fetchHelpers()
    alert('Faculty created successfully!')
  } else {
    formError.value = error.code === '23505' ? 'A department with this code already exists.' : error.message
  }
}

async function submitLevel() {
  formError.value = null
  loading.value = true
  const { error } = await (supabase.from('levels') as any).insert([levelForm.value])
  loading.value = false
  if (!error) {
    levelForm.value = { name: '', department_id: '' }
    fetchHelpers()
    alert('Level created successfully!')
  } else {
    formError.value = error.message
  }
}

async function submitGroup() {
  formError.value = null
  loading.value = true
  const { error } = await (supabase.from('groups') as any).insert([groupForm.value])
  loading.value = false
  if (!error) {
    groupForm.value = { name: '', level_id: '', headcount: null }
    alert('Student Group created successfully!')
  } else {
    formError.value = error.message
  }
}

async function submitTeacher() {
  formError.value = null
  loading.value = true
  
  // 1. Insert Teacher
  const { data: newTeacher, error } = await (supabase.from('teachers') as any)
    .insert([{ 
      full_name: teacherForm.value.full_name, 
      email: teacherForm.value.email, 
      department_id: teacherForm.value.department_id, 
      max_hours_per_week: teacherForm.value.max_hours_per_week 
    }])
    .select('id')
    .single()

  if (error) {
    loading.value = false
    formError.value = error.code === '23505' ? 'A professor with this email is already registered.' : error.message
    return
  }

  // 2. Handle Assignments
  if (teacherForm.value.courseIds.length > 0) {
    // Fetch all groups for the selected courses' levels
    const selectedCourses = courses.value.filter(c => teacherForm.value.courseIds.includes(c.id))
    const levelIds = [...new Set(selectedCourses.map(c => c.level_id))]
    
    const { data: targetGroups } = await (supabase.from('groups') as any)
      .select('id, level_id')
      .in('level_id', levelIds)
    
    const typedGroups = targetGroups as Group[] | null
    
    if (typedGroups && typedGroups.length > 0) {
      const assignmentsToInsert = []
      for (const courseId of teacherForm.value.courseIds) {
        const course = selectedCourses.find(c => c.id === courseId)
        const groupsAtLevel = typedGroups.filter(g => g.level_id === course.level_id)
        
        for (const group of groupsAtLevel) {
          assignmentsToInsert.push({
            teacher_id: newTeacher.id,
            course_id: courseId,
            group_id: group.id
          })
        }
      }
      
      if (assignmentsToInsert.length > 0) {
        await (supabase.from('course_teacher_assignments') as any).insert(assignmentsToInsert)
      }
    }
  }

  loading.value = false
  teacherForm.value = { full_name: '', email: '', department_id: '', max_hours_per_week: 18, courseIds: [] }
  alert('Teacher registered and subjects assigned successfully!')
}

async function submitCourse() {
  formError.value = null
  loading.value = true
  const { error } = await (supabase.from('courses') as any).insert([courseForm.value])
  loading.value = false
  if (!error) {
    courseForm.value = { name: '', code: '', department_id: '', level_id: '', num_lectures: 1, num_td: 2, num_tp: 0 }
    alert('Course registered successfully!')
  } else {
    formError.value = error.code === '23505' ? 'A course with this code already exists.' : error.message
  }
}

async function submitBuilding() {
  formError.value = null
  loading.value = true
  const { error } = await (supabase.from('buildings') as any).insert([buildingForm.value])
  loading.value = false
  if (!error) {
    buildingForm.value = { name: '', location: '' }
    fetchHelpers()
    alert('Building created successfully!')
  } else {
    formError.value = error.message
  }
}

async function submitRoom() {
  formError.value = null
  loading.value = true
  const { error } = await (supabase.from('rooms') as any).insert([roomForm.value])
  loading.value = false
  if (!error) {
    roomForm.value = { building_id: '', code: '', type: 'classroom', capacity: 30 }
    alert('Room registered successfully!')
  } else {
    formError.value = error.code === '23505' ? 'A room with this code already exists in the system.' : error.message
  }
}
</script>

<style scoped>
.font-heading {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}
.scale-up {
  animation: scaleUp 0.3s ease-out;
}
@keyframes scaleUp {
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
}
</style>