import type { ScheduleEntities, ScheduleResult, Session, Conflict, SessionType, Course, Teacher, Group, Room, Timeslot } from '~~/types/index'
import { checkRoomType, checkTeacherConflict, checkGroupConflict, getTeacherWeeklyHours, checkRoomConflict } from './constraints'
import crypto from 'crypto'

export async function greedySchedule(entities: ScheduleEntities): Promise<ScheduleResult> {
  const { courses, teachers, rooms, groups, timeslots, assignments } = entities
  const sessions: Partial<Session>[] = []
  const conflicts: Partial<Conflict>[] = []
  
  // Sort courses by difficulty (most constrained first)
  const sortedAssignments = assignments.sort((a, b) => {
    const aConstraints = countConstraints(a, entities)
    const bConstraints = countConstraints(b, entities)
    return bConstraints - aConstraints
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
        sessions.push(placed)
      } else {
        conflicts.push(createConflict('TEACHER_OVERLOAD', []))
      }
    }
  }
  
  return { sessions, conflicts }
}

function countConstraints(assignment: any, entities: ScheduleEntities): number {
  const teacher = entities.teachers.find(t => t.id === assignment.teacher_id)
  return teacher && teacher.max_hours_per_week < 10 ? 1 : 0
}

function tryPlaceSession({ course, teacher, group, type, sessions, rooms, timeslots, entities }: { course: Course, teacher: Teacher, group: Group, type: SessionType, sessions: Partial<Session>[], rooms: Room[], timeslots: Timeslot[], entities: ScheduleEntities }): Partial<Session> | null {
  const validRooms = rooms.filter(r => checkRoomType(r, type) && r.capacity >= group.headcount)
  
  // Prefer soft constraints: avoid last slot, spread across week
  const orderedSlots = [...timeslots].sort((a, b) => {
    const aScore = softConstraintScore(a, teacher, sessions as Session[], timeslots)
    const bScore = softConstraintScore(b, teacher, sessions as Session[], timeslots)
    return bScore - aScore
  })
  
  for (const timeslot of orderedSlots) {
    // Check teacher unavailability
    if (entities.unavailability.some(u => u.teacher_id === teacher.id && u.day === timeslot.day && u.slot_index === timeslot.slot_index)) continue
    if (checkTeacherConflict(sessions as Session[], { teacher_id: teacher.id, timeslot_id: timeslot.id })) continue
    if (checkGroupConflict(sessions as Session[], { group_id: group.id, timeslot_id: timeslot.id })) continue
    if (getTeacherWeeklyHours(sessions as Session[], teacher.id) >= teacher.max_hours_per_week) continue
    
    for (const room of validRooms) {
      if (checkRoomConflict(sessions as Session[], { room_id: room.id, timeslot_id: timeslot.id })) continue
      return {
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

function softConstraintScore(timeslot: Timeslot, teacher: Teacher, sessions: Session[], timeslots: Timeslot[]): number {
  let score = 10
  if (timeslot.slot_index === 5) score -= 3 // avoid last slot
  
  const dayCount = sessions.filter(s => {
    if (s.teacher_id !== teacher.id) return false
    const ts = timeslots.find(t => t.id === s.timeslot_id)
    return ts?.day === timeslot.day
  }).length
  
  if (dayCount > 3) score -= 2 // spread across week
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
