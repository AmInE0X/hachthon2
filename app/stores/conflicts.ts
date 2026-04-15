import { defineStore } from 'pinia'
import { useSupabaseClient } from '#imports'

export interface Conflict {
  id: string
  schedule_id: string
  conflict_code: string
  severity: 'error' | 'warning'
  description: string
  session_ids: string[]
  resolved: boolean
  created_at?: string
}

export const useConflictsStore = defineStore('conflicts', {
  state: () => ({
    conflicts: [] as Conflict[],
    loading: false
  }),
  actions: {
    async fetchConflicts(scheduleId: string) {
      this.loading = true
      const supabase = useSupabaseClient()
      
      const { data, error } = await (supabase.from('conflicts') as any)
        .select('*')
        .eq('schedule_id', scheduleId)
        .order('id', { ascending: false })
      
      if (data && !error) {
        this.conflicts = data as Conflict[]
      }
      this.loading = false
    },
    async resolveConflict(conflictId: string) {
      const supabase = useSupabaseClient()
      const { error } = await (supabase.from('conflicts') as any)
        .update({ resolved: true })
        .eq('id', conflictId)
        
      if (!error) {
        const index = this.conflicts.findIndex(c => c.id === conflictId)
        if (index > -1) {
          this.conflicts[index].resolved = true
        }
      }
    }
  }
})
