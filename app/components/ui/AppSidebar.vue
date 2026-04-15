<template>
  <aside 
    class="bg-[#111827] text-slate-300 border-r border-[#1f2937] flex flex-col transition-all duration-300 relative z-20"
    :class="collapsed ? 'w-20' : 'w-64'"
  >
    <!-- Brand / Header -->
    <div class="h-16 flex flex-col justify-center px-6 border-b border-[#1f2937] shrink-0">
      <div v-show="!collapsed" class="overflow-hidden flex-1 flex flex-col justify-center">
        <slot name="brand">
          <span class="font-bold text-xl whitespace-nowrap text-white flex items-center">
            ChronoGrid
          </span>
          <span class="text-[0.65rem] tracking-widest text-slate-500 dark:text-slate-400 dark:text-slate-400 uppercase mt-0.5">University Engine</span>
        </slot>
      </div>
    </div>

    <!-- Navigation List -->
    <ul class="flex-1 overflow-y-auto px-4 py-6 gap-2 flex-nowrap space-y-2">
      <slot :collapsed="collapsed"></slot>
    </ul>

    <!-- Footer Area -->
    <div v-if="$slots.footer" class="p-4 mt-auto shrink-0 transition-opacity" :class="collapsed ? 'opacity-0 invisible h-0 p-0 overflow-hidden text-center' : 'opacity-100'">
      <slot name="footer" :collapsed="collapsed"></slot>
    </div>
  </aside>
</template>

<script setup lang="ts">
const collapsed = defineModel('collapsed', { type: Boolean, default: false });
</script>
