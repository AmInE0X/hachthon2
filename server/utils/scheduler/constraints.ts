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
  const typeMap: Record<SessionType, RoomType> = {
    lecture: 'amphitheatre', 
    td: 'classroom', 
    tp: 'lab'
  }
  return room.type === typeMap[sessionType]
}

export function getTeacherWeeklyHours(sessions: Session[], teacherId: string): number {
  return sessions.filter(s => s.teacher_id === teacherId).length * 1.5 // 1.5h per slot
}
