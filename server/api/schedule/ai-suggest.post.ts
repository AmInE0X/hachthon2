import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const supabase = await serverSupabaseClient(event)
  
  // 1. Fetch Real-time Availability Context
  const [sessionsRes, roomsRes, slotsRes] = await Promise.all([
    supabase.from('sessions').select('room_id, timeslot_id').eq('schedule_id', body.scheduleId),
    supabase.from('rooms').select('*').limit(50),
    supabase.from('timeslots').select('*').limit(50)
  ])

  const sessions = (sessionsRes.data || []) as any[]
  const rooms = (roomsRes.data || []) as any[]
  const slots = (slotsRes.data || []) as any[]

  // Create availability map
  const occupied = new Set(sessions.map(s => `${s.room_id}-${s.timeslot_id}`))
  const availableSlots = []
  
  for (const r of rooms) {
    for (const s of slots) {
      if (!occupied.has(`${r.id}-${s.id}`)) {
        availableSlots.push({ 
          roomId: r.id, 
          slotId: s.id, 
          roomCode: r.code, 
          type: r.type,
          day: s.day, 
          time: `${s.start_time.substring(0, 5)}-${s.end_time.substring(0, 5)}`
        })
      }
      if (availableSlots.length > 15) break // Cap for context size
    }
    if (availableSlots.length > 15) break
  }

  // 2. Focused Suggestion Prompt
  const prompt = `You are a university timetable optimizer.
CONFLICT: ${body.conflictDescription}
AFFECTED SESSIONS: ${JSON.stringify(body.affectedSessions)}
TOP AVAILABLE SLOTS: ${JSON.stringify(availableSlots)}

Suggest exactly 2 alternative assignments to resolve this conflict.
Return ONLY a valid JSON array using this exact structure:
[
  { 
    "sessionId": "...", 
    "newTimeslotId": "...", 
    "newRoomId": "...", 
    "title": "Short title (e.g. Optimal Relocation)",
    "description": "Clear explanation of why this works",
    "confidence": 95
  }
]`

  try {
    const reply = await callAI("You are an expert scheduling engineer.", prompt, false)
    // Extract JSON from markdown if AI wraps it
    const jsonMatch = (typeof reply === 'string') ? reply.match(/\[[\s\S]*\]/) : null
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return []
  } catch (error) {
    console.error('AI Suggestion error:', error)
    return []
  }
})
