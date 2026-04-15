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
  let score = 50 // Base score for distribution logic
  
  // 1. Time Preference (Morning Bias)
  if (timeslot.slot_index >= 4) score -= 10 

  // 2. Load Calculation for the Group on this Day
  const groupSameDaySessions = sessions.filter(s => {
    if (s.group_id !== group.id) return false
    const ts = timeslots.find(t => t.id === s.timeslot_id)
    return ts?.day === timeslot.day
  })

  // 3. THE VACUUM BONUS: Favor starting classes on empty days
  if (groupSameDaySessions.length === 0) {
    score += 40
  } else {
    // 4. THE PRESSURE PENALTY: Heavier days become progressively less attractive
    // Reduces score by 15 points per existing session
    score -= (groupSameDaySessions.length * 15)
  }

  // 5. SUBJECT DIFFUSION: Strictly avoid stacking the SAME course twice on one day
  const sameCourseOnSameDay = groupSameDaySessions.some(s => s.course_id === course.id)
  if (sameCourseOnSameDay) {
    score -= 100 // Heavy penalty to force spread
  }

  // 6. DENSITY VS BALANCE: Moderate adjacency bonus
  // We keep +10 to avoid isolated "islands" while allowing distribution to win
  const hasAdjacent = groupSameDaySessions.some(s => {
    const ts = timeslots.find(t => t.id === s.timeslot_id)
    return ts && Math.abs(ts.slot_index - timeslot.slot_index) === 1
  })

  if (hasAdjacent) {
    score += 10
  }
  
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