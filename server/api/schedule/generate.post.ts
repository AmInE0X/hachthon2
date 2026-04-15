import { serverSupabaseClient } from '#supabase/server'
import { greedySchedule } from '~~/server/utils/scheduler/greedy'
import { localSearch } from '~~/server/utils/scheduler/localSearch'
import { detectAllConflicts } from '~~/server/utils/scheduler/conflictDetector'
import type { Session, Conflict } from '~~/types/index'
import crypto from 'crypto'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient(event)
  const body = await readBody(event)
  
  // 1. Fetch all entities
  const [rooms, teachers, courses, groups, timeslots, assignments, unavailability] =
    await Promise.all([
      supabase.from('rooms').select('*'),
      supabase.from('teachers').select('*'),
      supabase.from('courses').select('*'),
      supabase.from('groups').select('*'),
      supabase.from('timeslots').select('*').order('day').order('slot_index'),
      supabase.from('course_teacher_assignments').select('*'),
      supabase.from('teacher_unavailability').select('*')
    ].map(q => q.then((r: any) => r.data ?? [])))
  
  const entities = { rooms, teachers, courses, groups, timeslots, assignments, unavailability }
  
  // 1.5. Pre-flight checks to prevent "Session = 0"
  if (assignments.length === 0) {
    throw createError({ statusCode: 400, message: "Engine Error: No Faculty Assignments found. Please link Teachers to Courses in the Manage Faculty section." })
  }
  if (timeslots.length === 0) {
    throw createError({ statusCode: 400, message: "Engine Error: No Timeslots defined. System requires chronological nodes to generate." })
  }
  if (rooms.length === 0) {
    throw createError({ statusCode: 400, message: "Engine Error: Infrastructure Missing. At least one Room is required." })
  }
  
  const totalCourseHours = courses.reduce((acc: number, c: any) => acc + (c.num_lectures || 0) + (c.num_td || 0) + (c.num_tp || 0), 0)
  if (totalCourseHours === 0) {
    throw createError({ statusCode: 400, message: "Engine Error: Curriculum Logic Error. All courses are set to 0 hours. Please define Lecture/TD/TP counts in Courses." })
  }
  
  // 2. Run greedy algorithm
  let { sessions, conflicts } = await greedySchedule(entities)
  
  // 3. Run local search if requested
  if (body.useLocalSearch) {
    sessions = localSearch(sessions as Session[], entities)
  }
  
  // 4. If AI mode enabled, call Gemini for conflict resolution
  if (body.useAI && conflicts.length > 0) {
    // We will simulate the AI resolution structure here, since the full gemini conflict loop
    // involves a different endpoint or complex LLM looping.
    // For now, if useAI is true, it proceeds but the user specifically uses ai-suggest later.
  }
  
  // 5. Detect remaining conflicts
  const finalConflicts = detectAllConflicts(sessions as Session[], entities)
  
  // 6. Create schedule record
  const { data: schedule } = await (supabase.from('schedules') as any).insert({
    name: body.name || `Schedule ${new Date().toISOString().slice(0,10)}`,
    status: 'draft',
    conflict_count: finalConflicts.filter((c: any) => c.severity === 'error').length
  }).select().single()

  if (!schedule) {
    throw new Error('Failed to create schedule DB record')
  }
  
  // 7. Bulk insert sessions
  const sessionsToInsert = sessions.map(s => ({ ...s, schedule_id: schedule.id, id: crypto.randomUUID() }))
  if (sessionsToInsert.length > 0) {
    await (supabase.from('sessions') as any).insert(sessionsToInsert)
  }
  
  // 8. Insert conflicts
  if (finalConflicts.length) {
    await (supabase.from('conflicts') as any).insert(
      finalConflicts.map(c => ({ ...c, schedule_id: schedule.id }))
    )
  }
  
  return { schedule, sessionCount: sessionsToInsert.length, conflictCount: finalConflicts.length, conflicts: finalConflicts }
})
