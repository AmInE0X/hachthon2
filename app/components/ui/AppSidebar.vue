<template>
  <aside 
    class="bg-base-200/30 border-r border-base-200/50 flex flex-col transition-all duration-300 relative z-20"
    :class="collapsed ? 'w-20' : 'w-64'"
  >
    <!-- Brand / Header -->
    <div class="h-16 flex items-center justify-between px-4 border-b border-base-200/50 shrink-0">
      <div v-show="!collapsed" class="overflow-hidden flex-1">
        <slot name="brand">
          <span class="font-bold text-lg whitespace-nowrap text-primary flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
            Dashboard
          </span>
        </slot>
      </div>
      
      <!-- Collapse toggle -->
      <button 
        class="text-base-content/50 hover:text-base-content transition-colors btn btn-sm btn-circle btn-ghost"
        @click="collapsed = !collapsed"
        :class="{ 'mx-auto': collapsed }"
      >
        <svg v-if="!collapsed" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
    </div>

    <!-- Navigation List (wrapper for daisyUI menu) -->
    <ul class="menu flex-1 overflow-y-auto px-2 py-4 gap-2 whitespace-nowrap overflow-x-hidden flex-nowrap">
      <slot :collapsed="collapsed"></slot>
    </ul>

    <!-- Footer Area -->
    <div v-if="$slots.footer" class="p-4 border-t border-base-200/50 mt-auto shrink-0 transition-opacity" :class="collapsed ? 'opacity-0 invisible h-0 p-0 overflow-hidden text-center' : 'opacity-100'">
      <slot name="footer" :collapsed="collapsed"></slot>
    </div>
  </aside>
</template>

<script setup lang="ts">
const collapsed = defineModel('collapsed', { type: Boolean, default: false });
</script>
