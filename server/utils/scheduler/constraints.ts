import type { Session, Room, SessionType, RoomType } from '~~/types/index'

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

export function checkRoomType(room: Room, sessionType: SessionType): boolean {
  if (sessionType === 'lecture') {
    return room.type === 'amphitheatre' || room.type === 'classroom'
  }
  if (sessionType === 'td') return room.type === 'classroom'
  if (sessionType === 'tp') return room.type === 'lab'
  return false
}

export function getTeacherWeeklyHours(sessions: Session[], teacherId: string): number {
  return sessions.filter(s => s.teacher_id === teacherId).length * 1.5 // 1.5h per slot
}
