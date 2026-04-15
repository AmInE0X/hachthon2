import type { Session, Conflict, ScheduleEntities, ConflictCode } from '~~/types/index'

export function detectAllConflicts(sessions: Session[], entities: ScheduleEntities): Conflict[] {
  const conflicts: Conflict[] = []
  
  // ROOM_DOUBLE_BOOK
  const roomSlotGroups = groupBy(sessions, s => `${s.room_id}-${s.timeslot_id}`)
  Object.values(roomSlotGroups).forEach(group => {
    const first = group[0]
    if (group.length > 1 && first) {
      conflicts.push({
        id: crypto.randomUUID(), 
        schedule_id: first.schedule_id,
        conflict_code: 'ROOM_DOUBLE_BOOK', 
        severity: 'error',
        description: `Room double-booked at slot ${first.timeslot_id}`,
        session_ids: group.map(s => s.id), 
        resolved: false
      })
    }
  })

  // TEACHER_DOUBLE_BOOK
  const teacherSlotGroups = groupBy(sessions, s => `${s.teacher_id}-${s.timeslot_id}`)
  Object.values(teacherSlotGroups).forEach(group => {
    if (group.length > 1) {
      conflicts.push(conflictBase('TEACHER_DOUBLE_BOOK', 'error', group, `Teacher double booked`))
    }
  })
  
  // TEACHER_OVERLOAD
  const teacherSessions = groupBy(sessions, s => s.teacher_id)
  Object.entries(teacherSessions).forEach(([teacherId, teacherSess]) => {
    const teacher = entities.teachers.find(t => t.id === teacherId)
    if (teacher && teacherSess.length * 1.5 > teacher.max_hours_per_week) {
      conflicts.push(conflictBase('TEACHER_OVERLOAD', 'error', teacherSess, `Teacher overload: ${teacher.full_name}`))
    }
  })
  
  return conflicts
}

function groupBy<T>(array: T[], keyGetter: (item: T) => string): Record<string, T[]> {
  const map: Record<string, T[]> = {}
  array.forEach(item => {
    const key = keyGetter(item)
    if (!map[key]) {
      map[key] = []
    }
    map[key].push(item)
  })
  return map
}

function conflictBase(code: ConflictCode, severity: 'error' | 'warning', group: Session[], desc: string): Conflict {
  const first = group[0]
  if (!first) throw new Error('Cannot create conflict from empty group')
  
  return {
    id: crypto.randomUUID(),
    schedule_id: first.schedule_id,
    conflict_code: code,
    severity,
    description: desc,
    session_ids: group.map(s => s.id),
    resolved: false
  }
}
