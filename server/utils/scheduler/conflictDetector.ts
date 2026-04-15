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
  
  // TEACHER_OVERLOAD (9h weekly limit)
  const teacherSessions = groupBy(sessions, s => s.teacher_id)
  Object.entries(teacherSessions).forEach(([teacherId, teacherSess]) => {
    if (teacherSess.length * 1.5 > 9) {
      conflicts.push(conflictBase('TEACHER_OVERLOAD', 'error', teacherSess, `Teacher exceeds 9h weekly maximum`))
    }
  })

  // GROUP_DAILY_OVERLOAD (6h daily limit)
  const groupDaySessions = groupBy(sessions, s => {
    const ts = entities.timeslots.find(t => t.id === s.timeslot_id)
    return `${s.group_id}-${ts?.day}`
  })
  Object.values(groupDaySessions).forEach(sessGroup => {
    if (sessGroup.length * 1.5 > 6) {
      conflicts.push(conflictBase('GROUP_DAILY_OVERLOAD' as any, 'error', sessGroup, `Group exceeds 6h daily maximum`))
    }
  })

  // ROOM_TYPE_MISMATCH & CAPACITY_VIOLATION
  sessions.forEach(s => {
    const room = entities.rooms.find(r => r.id === s.room_id)
    const group = entities.groups.find(g => g.id === s.group_id)
    if (room && group) {
      // Capacity check
      if (group.headcount > room.capacity) {
        conflicts.push(conflictBase('ROOM_CAPACITY_VIOLATION' as any, 'error', [s], `Room capacity exceeded`))
      }
      // Type mapping check
      if (s.type === 'lecture' && room.type !== 'amphitheatre') {
         conflicts.push(conflictBase('ROOM_TYPE_MISMATCH' as any, 'error', [s], `Lecture requires Amphitheatre`))
      }
      if (group.headcount > 90 && room.type !== 'amphitheatre') {
         conflicts.push(conflictBase('ROOM_TYPE_MISMATCH' as any, 'error', [s], `Groups over 90 require Amphitheatre`))
      }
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
