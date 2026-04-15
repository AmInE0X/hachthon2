import { serverSupabaseClient } from '#supabase/server'
import type { Session, Timeslot, Schedule } from '~~/types/index'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient(event)
  
  // 1. Get the most recent schedule
  const { data: latestSchedule } = await supabase
    .from('schedules')
    .select('*')
    .order('generated_at', { ascending: false })
    .limit(1)
    .single()
    
  if (!latestSchedule) {
    return { heatmap: [], totalSessions: 0, conflicts: 0, activeScheduleId: null }
  }

  // 2. Fetch all sessions for this schedule
  const { data: sessionsData } = await supabase
    .from('sessions')
    .select('*, timeslot_id')
    .eq('schedule_id', latestSchedule.id)
    
  const sessions = sessionsData as Session[] || []
  
  // 3. Fetch timeslots
  const { data: timeslotsData } = await supabase
    .from('timeslots')
    .select('*')
    
  const timeslots = timeslotsData as Timeslot[] || []

  // 4. Generate Heatmap Matrix
  const days = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday']
  const slotsCount = 6
  
  const heatmap = days.map(day => {
    return {
      day,
      slots: Array.from({ length: slotsCount }).map((_, slotIndex) => {
        // Find timeslots for this day and slotIndex
        const tsMatch = timeslots.filter(t => t.day === day && t.slot_index === slotIndex).map(t => t.id)
        
        // Count sessions in these timeslots
        const count = sessions.filter(s => tsMatch.includes(s.timeslot_id)).length
        
        // Compute density (let's assume max 15 rooms max globally for color scaling)
        const density = Math.min(count / 15, 1)
        
        return {
          slotIndex,
          count,
          density // 0 to 1
        }
      })
    }
  })

  return {
    activeScheduleId: latestSchedule.id,
    scheduleName: latestSchedule.name,
    totalSessions: sessions.length,
    conflicts: latestSchedule.conflict_count,
    heatmap
  }
})
