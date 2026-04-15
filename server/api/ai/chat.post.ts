import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const supabase = await serverSupabaseClient(event)
  
  // 1. Resolve Schedule ID (Fallback to latest if not provided)
  let activeScheduleId = body.scheduleId
  if (!activeScheduleId) {
    const { data } = await supabase.from('schedules').select('id').order('generated_at', { ascending: false }).limit(1).single()
    const latest = data as { id: string } | null
    if (latest) activeScheduleId = latest.id
  }

  // 1. Fetch Deep Context
  const [sessionsRes, conflictsRes] = await Promise.all([
    supabase.from('sessions').select(`
      *, course:courses(name,code), teacher:teachers(full_name), 
      room:rooms(code), group:groups(name), timeslot:timeslots(day,start_time,end_time)
    `).eq('schedule_id', activeScheduleId).limit(100),
    supabase.from('conflicts').select('*').eq('schedule_id', activeScheduleId).eq('resolved', false)
  ])
  
  const sessions = sessionsRes.data || []
  const conflicts = conflictsRes.data || []

  // 2. Specialized System Prompt
  const systemPrompt = `You are the ChronoGrid Neural Assistant, a high-level university scheduling intelligence.
Your objective is to help administrators manage the timetable, resolve collisions, and optimize room utilization.

CONTEXT:
- Active Schedule ID: ${body.scheduleId}
- Current Sessions: ${sessions.length} (Sample: ${JSON.stringify(sessions.slice(0, 15))})
- Active (Unresolved) Conflicts: ${conflicts.length}
- Conflict Details: ${JSON.stringify(conflicts)}

OUTPUT PROTOCOL:
1. If discussing a specific set of conflicts, YOU MUST return a JSON block at the END of your message using this structure:
   {
     "type": "conflicts",
     "content": "A brief summary of what you found",
     "data": [
       { "time": "HH:MM - HH:MM", "course": "CODE-L1", "type": "TD|COURS|TP", "action": "REASSIGN|RESOLVE" }
     ]
   }
2. Otherwise, respond with clear, authoritative markdown text.
3. Be concise. Focus on data-driven insights.`
  
  const userMessage = body.messages[body.messages.length - 1].content

  try {
    const reply = await callAI(systemPrompt, userMessage, false)
    return { reply }
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: `Neural Engine Error: ${error.message}`
    })
  }
})
