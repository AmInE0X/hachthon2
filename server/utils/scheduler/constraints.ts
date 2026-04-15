import type { Session, Room, SessionType, RoomType, Timeslot, Group } from '~~/types/index'

export function checkRoomConflict(sessions: Session[], newSession: Partial<Session>): boolean {
  return sessions.some(s => 
    s.room_id === newSession.room_id && 
    s.timeslot_id === newSession.timeslot_id &&
    s.id !== newSession.id
  )
}

export function checkTeacherConflict(sessions: Session[], newSession: Partial<Session>): boolean {
  return sessions.some(s => 
    s.teacher_id === newSession.teacher_id && 
    s.timeslot_id === newSession.timeslot_id
  )
}

export function checkGroupConflict(sessions: Session[], newSession: Partial<Session>): boolean {
  return sessions.some(s => 
    s.group_id === newSession.group_id && 
    s.timeslot_id === newSession.timeslot_id
  )
}

export function checkRoomType(room: Room, type: SessionType, headcount: number): boolean {
  // Hard Constraint: If students > 90, must use Amphitheatre
  if (headcount > 90 && room.type !== 'amphitheatre') return false

  // Session Type Mapping
  if (type === 'lecture') {
    return room.type === 'amphitheatre'
  }
  if (type === 'td') return room.type === 'classroom'
  if (type === 'tp') return room.type === 'lab'
  
  return false
}

export function getTeacherWeeklyHours(sessions: Session[], teacherId: string): number {
  return sessions.filter(s => s.teacher_id === teacherId).length * 1.5 // 1.5h per slot
}

export function getGroupDailyHours(sessions: Session[], groupId: string, day: string, timeslots: Timeslot[]): number {
  return sessions.filter(s => {
    if (s.group_id !== groupId) return false
    const ts = timeslots.find(t => t.id === s.timeslot_id)
    return ts?.day === day
  }).length * (80 / 60) // Adjusted to 80m instructional time
}

export function checkConsecutiveLimit(sessions: Session[], teacherId: string, targetTimeslot: Timeslot, timeslots: Timeslot[]): boolean {
  const daySessions = sessions
    .filter(s => s.teacher_id === teacherId)
    .map(s => timeslots.find(t => t.id === s.timeslot_id))
    .filter((ts): ts is Timeslot => !!ts && ts.day === targetTimeslot.day)
  
  const slotIndices = daySessions.map(ts => ts.slot_index)
  slotIndices.push(targetTimeslot.slot_index)
  slotIndices.sort((a, b) => a - b)

  // Check for 4 consecutive indices
  let consecutiveCount = 1
  for (let i = 0; i < slotIndices.length - 1; i++) {
    const current = slotIndices[i]
    const next = slotIndices[i + 1]
    
    if (current !== undefined && next !== undefined && next - current === 1) {
      consecutiveCount++
      if (consecutiveCount >= 4) return true
    } else {
      consecutiveCount = 1
    }
  }
  return false
}
