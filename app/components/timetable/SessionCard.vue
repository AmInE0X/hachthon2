<template>
  <div class="session-card m-1 p-2 rounded-lg shadow-md cursor-grab active:cursor-grabbing hover:scale-[1.02] transition-all bg-base-100 flex flex-col gap-1 ring-1 ring-base-300 border-l-4"
    :class="typeBorderClass"
    @mouseenter="showTooltip = true" 
    @mouseleave="showTooltip = false">
    
    <div class="flex justify-between items-start w-full">
      <div class="font-bold text-xs truncate max-w-[80%]">{{ session.course?.code }}</div>
      <div v-if="hasConflict" class="text-error cursor-help text-sm" title="Conflict Detected">⚠️</div>
    </div>
    
    <div class="text-[10px] text-base-content/70 truncate">{{ session.teacher?.full_name }}</div>
    
    <div class="flex gap-1 flex-wrap mt-auto pt-1">
      <span class="badge badge-sm badge-ghost text-[9px]">{{ session.room?.code }}</span>
      <span class="badge badge-sm badge-outline badge-primary text-[9px]">{{ session.group?.name }}</span>
      <span class="badge badge-sm badge-outline badge-secondary text-[9px] uppercase">{{ session.type }}</span>
    </div>

    <!-- Need teleport to put tooltip at body level to avoid overflow clipping -->
    <Teleport to="body">
      <div v-if="showTooltip" 
        class="fixed z-50 bg-neutral text-neutral-content p-3 rounded shadow-xl pointer-events-none text-sm w-48"
        :style="tooltipStyle">
        <div class="font-bold border-b border-neutral-focus pb-1 mb-1">{{ session.course?.name }}</div>
        <div><strong>Teacher:</strong> {{ session.teacher?.full_name }}</div>
        <div><strong>Room:</strong> {{ session.room?.code }} ({{ session.room?.type }})</div>
        <div><strong>Group:</strong> {{ session.group?.name }}</div>
        <div class="mt-1 badge badge-sm badge-accent">{{ session.type }}</div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue'
import { useMouse } from '@vueuse/core'
import type { Session } from '~~/types/index'
import { useConflictsStore } from '~/stores/conflicts'

const props = defineProps<{
  session: Session
}>()

const showTooltip = ref(false)
const { x, y } = useMouse()

const conflictStore = useConflictsStore()

const hasConflict = computed(() => {
  return conflictStore.conflicts.some(c => !c.resolved && c.session_ids.includes(props.session.id))
})

const typeBorderClass = computed(() => {
  switch(props.session.type) {
    case 'lecture': return 'border-l-primary'
    case 'td': return 'border-l-secondary'
    case 'tp': return 'border-l-accent'
    default: return 'border-l-neutral'
  }
})

const tooltipStyle = computed(() => ({
  top: `${y.value + 15}px`,
  left: `${x.value + 15}px`
}))
</script>

<style scoped>
.session-card {
  min-height: 80px;
}
</style>
