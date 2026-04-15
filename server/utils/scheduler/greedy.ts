import type { ScheduleEntities, ScheduleResult, Session, Conflict, SessionType, Course, Teacher, Group, Room, Timeslot } from '~~/types/index'
import { checkRoomType, checkTeacherConflict, checkGroupConflict, getTeacherWeeklyHours, checkRoomConflict, getGroupDailyHours, checkConsecutiveLimit } from './constraints'
import crypto from 'crypto'

export async function greedySchedule(entities: ScheduleEntities): Promise<ScheduleResult> {
  const { courses, teachers, rooms, groups, timeslots, assignments } = entities
  const sessions: Partial<Session>[] = []
  const conflicts: Partial<Conflict>[] = []
  
  // Sort assignments by Group Headcount (Larger Groups First optimization)
  const sortedAssignments = [...assignments].sort((a, b) => {
    const groupA = groups.find(g => g.id === a.group_id)
    const groupB = groups.find(g => g.id === b.group_id)
    return (groupB?.headcount || 0) - (groupA?.headcount || 0)
  })
  
  for (const assignment of sortedAssignments) {
    const course = courses.find(c => c.id === assignment.course_id)!
    const teacher = teachers.find(t => t.id === assignment.teacher_id)!
    const group = groups.find(g => g.id === assignment.group_id)!
    
    if (!course || !teacher || !group) continue;

    const sessionTypes: SessionType[] = [
      ...Array(course.num_lectures).fill('lecture'),
      ...Array(course.num_td).fill('td'),
      ...Array(course.num_tp).fill('tp')
    ]
    
    for (const type of sessionTypes) {
      const placed = tryPlaceSession({ course, teacher, group, type, sessions, rooms, timeslots, entities })
      if (placed) {
        sessions.push(placed as Session)
      } else {
        conflicts.push(createConflict('UNPLACED_SESSION', [assignment.course_id]))
      }
    }
  }
  
  return { sessions: sessions as Session[], conflicts: conflicts as Conflict[] }
}

function tryPlaceSession({ course, teacher, group, type, sessions, rooms, timeslots, entities }: { course: Course, teacher: Teacher, group: Group, type: SessionType, sessions: Partial<Session>[], rooms: Room[], timeslots: Timeslot[], entities: ScheduleEntities }): Partial<Session> | null {
  const validRooms = rooms.filter(r => checkRoomType(r, type, group.headcount))
  
  // Neural Gravity Scoring: Avoid gaps and spread logically
  const orderedSlots = [...timeslots].sort((a, b) => {
    const aScore = softConstraintScore(a, group, course, sessions as Session[], timeslots)
    const bScore = softConstraintScore(b, group, course, sessions as Session[], timeslots)
    return bScore - aScore
  })
  
  for (const timeslot of orderedSlots) {
    // Hard Constraint: Teacher Availability
    if (entities.unavailability.some(u => u.teacher_id === teacher.id && u.day === timeslot.day && u.slot_index === timeslot.slot_index)) continue
    
    // Hard Constraint: 9h Weekly Limit for Teacher
    if (getTeacherWeeklyHours(sessions as Session[], teacher.id) >= 9) continue
    
    // Hard Constraint: 6h Daily Limit for Group
    if (getGroupDailyHours(sessions as Session[], group.id, timeslot.day, timeslots) >= 6) continue

    // Hard Constraint: Teacher Fatigue (Max 3 Consecutive)
    if (checkConsecutiveLimit(sessions as Session[], teacher.id, timeslot, timeslots)) continue

    if (checkTeacherConflict(sessions as Session[], { teacher_id: teacher.id, timeslot_id: timeslot.id })) continue
    if (checkGroupConflict(sessions as Session[], { group_id: group.id, timeslot_id: timeslot.id })) continue
    
    for (const room of validRooms) {
      if (checkRoomConflict(sessions as Session[], { room_id: room.id, timeslot_id: timeslot.id })) continue
      return {
        id: crypto.randomUUID(),
        course_id: course.id, 
        teacher_id: teacher.id, 
        room_id: room.id,
        group_id: group.id, 
        timeslot_id: timeslot.id, 
        type, 
        is_manual_override: false
      }
    }
  }
  return null
}

function softConstraintScore(timeslot: Timeslot, group: Group, course: Course, sessions: Session[], timeslots: Timeslot[]): number {
  let score = 10
  
  // Penalty for late slots
  if (timeslot.slot_index >= 4) score -= 5 

  // Gap Avoidance Density Bonus: Check adjacency for this group
  const sameDaySessions = sessions.filter(s => {
    if (s.group_id !== group.id) return false
    const ts = timeslots.find(t => t.id === s.timeslot_id)
    return ts?.day === timeslot.day
  })

  const hasAdjacent = sameDaySessions.some(s => {
    const ts = timeslots.find(t => t.id === s.timeslot_id)
    return ts && Math.abs(ts.slot_index - timeslot.slot_index) === 1
  })

  // Subject Diffusion Penalty: Prefer spreading the SAME course across different days
  const sameCourseOnSameDay = sameDaySessions.some(s => s.course_id === course.id)
  if (sameCourseOnSameDay) score -= 50

  // Gravity Bonus: if adjacent, score high to avoid gaps
  if (hasAdjacent) score += 20
  else if (sameDaySessions.length > 0) score -= 10 // avoid starting a new cluster if possible
  
  return score
}

function createConflict(code: string, sessionIds: string[]): Partial<Conflict> {
  return {
    id: crypto.randomUUID(),
    conflict_code: code as any,
    severity: 'error',
    description: `Constraint failed: ${code}`,
    session_ids: sessionIds,
    resolved: false
  }
}