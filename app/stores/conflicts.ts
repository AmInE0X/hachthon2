import { defineStore } from 'pinia'
import type { Conflict } from '~~/types/index'

export const useConflictsStore = defineStore('conflicts', {
  state: () => ({
    conflicts: [] as Conflict[]
  }),
  actions: {
    async fetchConflicts(scheduleId: string) {
      const supabase = useSupabaseClient()
      const { data } = await (supabase.from('conflicts') as any).select('*').eq('schedule_id', scheduleId)
      if (data) this.conflicts = data
    },
    async resolveConflict(conflictId: string) {
      const supabase = useSupabaseClient()
      await (supabase.from('conflicts') as any).update({ resolved: true }).eq('id', conflictId)
      const idx = this.conflicts.findIndex(c => c.id === conflictId)
      if (idx !== -1) {
        const conflict = this.conflicts[idx]
        if (conflict) conflict.resolved = true
      }
    }
  }
})
