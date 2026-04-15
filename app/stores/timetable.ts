import { defineStore } from 'pinia'
import type { Session, Schedule } from '~~/types/index'

export const useTimetableStore = defineStore('timetable', {
  state: () => ({
    currentSchedule: null as Schedule | null,
    sessions: [] as Session[],
    loading: false
  }),
  actions: {
    async fetchSchedule(scheduleId: string) {
      this.loading = true
      const supabase = useSupabaseClient()
      
      const { data: schedule } = await supabase.from('schedules').select('*').eq('id', scheduleId).single()
      if (schedule) this.currentSchedule = schedule
      
      const { data: sessData } = await supabase.from('sessions')
        .select(`*, course:courses(*), teacher:teachers(*), room:rooms(*), group:groups(*), timeslot:timeslots(*)`)
        .eq('schedule_id', scheduleId)
      
      if (sessData) this.sessions = sessData
      this.loading = false
    },
    updateSessionLocally(sessionId: string, newTimeslotId: string, newRoomId: string) {
      const idx = this.sessions.findIndex(s => s.id === sessionId)
      if (idx !== -1) {
        this.sessions[idx].timeslot_id = newTimeslotId
        this.sessions[idx].room_id = newRoomId
        // The real implementation would update timeslot/room object refs here if needed
      }
    }
  }
})
