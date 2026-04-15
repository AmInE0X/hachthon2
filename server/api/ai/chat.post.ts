import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()
  const supabase = await serverSupabaseClient(event)
  
  // Fetch current schedule summary for context
  const { data: sessions } = await supabase.from('sessions').select(`
    *, course:courses(name,code), teacher:teachers(full_name), 
    room:rooms(code), group:groups(name), timeslot:timeslots(day,start_time,end_time)
  `).eq('schedule_id', body.scheduleId).limit(200)
  
  const systemPrompt = `You are ChronoGrid AI, assistant for a university timetable system.
Current schedule has ${sessions?.length || 0} sessions.
Schedule data (sample): ${JSON.stringify(sessions?.slice(0, 20))}
When asked to find sessions, filter from this data and present as a formatted table.
When asked about conflicts or suggestions, reason step by step.
Keep responses concise and structured.`
  
  const response: any = await $fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${config.geminiApiKey}`, {
    method: 'POST',
    body: {
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: body.messages.map((m: any) => ({ role: m.role, parts: [{ text: m.content }] }))
    }
  })
  
  return { reply: response.candidates[0].content.parts[0].text }
})
