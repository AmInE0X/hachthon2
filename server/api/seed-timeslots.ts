import { serverSupabaseClient } from '#supabase/server'
import crypto from 'crypto'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient(event)
  
  const days = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday']
  const times = [
    { start: '08:00', end: '09:30', index: 0 },
    { start: '09:30', end: '11:00', index: 1 },
    { start: '11:00', end: '12:30', index: 2 },
    { start: '13:30', end: '15:00', index: 3 },
    { start: '15:00', end: '16:30', index: 4 },
    { start: '16:30', end: '18:00', index: 5 }
  ]
  
  const { data: existingSlots } = await supabase.from('timeslots').select('day, slot_index')
  const existingSet = new Set((existingSlots || []).map(s => `${s.day}-${s.slot_index}`))
  
  const toInsert = []
  
  for (const day of days) {
    for (const t of times) {
       if (!existingSet.has(`${day}-${t.index}`)) {
          toInsert.push({
             id: crypto.randomUUID(),
             day: day,
             slot_index: t.index,
             start_time: t.start,
             end_time: t.end
          })
       }
    }
  }
  
  if (toInsert.length > 0) {
    const { error } = await supabase.from('timeslots').insert(toInsert)
    if (error) return { success: false, error }
    return { success: true, message: `Inserted ${toInsert.length} timeslots.` }
  }
  
  return { success: true, message: 'Timeslots already fully seeded.' }
})
