export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()
  
  const prompt = `You are a university timetable optimizer.
A scheduling conflict was detected: ${body.conflictDescription}
Affected sessions: ${JSON.stringify(body.affectedSessions, null, 2)}
Available timeslots: ${JSON.stringify(body.availableSlots, null, 2)}
Available rooms: ${JSON.stringify(body.availableRooms, null, 2)}

Suggest exactly 3 alternative assignments to resolve this conflict.
Return ONLY a valid JSON array with no preamble:
[
  { "sessionId": "...", "newTimeslotId": "...", "newRoomId": "...", "reason": "short reason" },
  ...
]`

  const response: any = await $fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.geminiApiKey}`, {
    method: 'POST',
    body: { contents: [{ parts: [{ text: prompt }] }] }
  })
  
  const text = response.candidates[0].content.parts[0].text
  const clean = text.replace(/```json|```/g, '').trim()
  return JSON.parse(clean)
})
