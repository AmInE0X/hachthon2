<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-3xl font-bold">Curriculum Inventory</h1>
        <p class="text-base-content/60">Manage academic loads, session distribution, and faculty assignments.</p>
      </div>
      <button class="btn btn-primary">+ Create Course</button>
    </div>

    <!-- UI Mock for Courses page -->
    <div class="bg-base-100 rounded-box shadow-lg border border-base-200 overflow-hidden">
      <!-- Minimal simplified mock structure derived from design prompt -->
      <div class="p-4 border-b border-base-200 bg-base-200 flex items-center justify-between">
        <div class="flex gap-4">
          <div class="form-control">
            <input type="text" placeholder="Search courses..." class="input input-sm input-bordered w-full max-w-xs" />
          </div>
          <div class="flex gap-2">
            <span class="badge badge-lg">L1</span>
            <span class="badge badge-lg badge-outline">L2</span>
            <span class="badge badge-lg badge-outline">L3</span>
          </div>
        </div>
      </div>
      
      <div class="p-4 flex flex-col gap-4">
        <!-- Mock up a single course with unassigned elements -->
        <div class="border border-base-300 rounded-lg p-4 flex flex-col gap-4 bg-base-100">
          <div class="flex items-center gap-4 justify-between">
            <div class="flex items-center gap-4">
              <div class="w-1 h-12 bg-primary rounded"></div>
              <div>
                <div class="text-sm font-bold text-primary">CS-302</div>
                <div class="font-bold text-lg">Advanced Data Structures</div>
                <div class="text-xs uppercase text-base-content/50">Computer Science</div>
              </div>
            </div>
            
            <div class="flex text-center gap-6 divide-x divide-base-300">
              <div class="px-4">
                <div class="text-xs text-base-content/50 font-bold mb-1">LEC</div>
                <div class="font-mono">24h</div>
              </div>
              <div class="px-4">
                <div class="text-xs text-base-content/50 font-bold mb-1">TD</div>
                <div class="font-mono">18h</div>
              </div>
              <div class="px-4">
                <div class="text-xs text-base-content/50 font-bold mb-1">TP</div>
                <div class="font-mono">36h</div>
              </div>
            </div>

            <div>
              <button class="btn btn-sm btn-ghost">Edit</button>
            </div>
          </div>
          
          <div class="bg-base-200/50 p-4 rounded text-sm border border-base-300">
             <div class="flex justify-between items-center mb-3">
               <span class="text-xs font-bold text-base-content/60 uppercase">TD Assignments (3/8 Unassigned)</span>
               <button class="btn btn-xs btn-outline">Add Group</button>
             </div>
             <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
               <div class="badge badge-outline badge-primary p-3 w-full justify-between">Group A: <span class="font-bold">Prof. Higgins</span></div>
               <div class="badge badge-outline badge-primary p-3 w-full justify-between">Group B: <span class="font-bold">Prof. Higgins</span></div>
               <div class="badge badge-outline border-error text-error border-dashed p-3 w-full justify-between">Group C: <span>Unassigned</span></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
