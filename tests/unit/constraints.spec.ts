import { describe, it, expect } from 'vitest'
import { getTeacherWeeklyHours, getGroupDailyHours, checkRoomType } from '~~/server/utils/scheduler/constraints'
import type { Session, Room, Timeslot } from '~~/types'

describe('University Constraints Logic', () => {
  const mockSessions: Session[] = [
    { id: '1', teacher_id: 't1', group_id: 'g1', timeslot_id: 'ts1', room_id: 'r1', type: 'lecture' } as Session,
    { id: '2', teacher_id: 't1', group_id: 'g1', timeslot_id: 'ts2', room_id: 'r1', type: 'td' } as Session,
  ]

  const mockTimeslots: Timeslot[] = [
    { id: 'ts1', day: 'Saturday', slot_index: 0 } as Timeslot,
    { id: 'ts2', day: 'Saturday', slot_index: 1 } as Timeslot,
  ]

  it('correctly calculates weekly teacher hours (1.5h per slot)', () => {
    const hours = getTeacherWeeklyHours(mockSessions, 't1')
    expect(hours).toBe(3.0) // 2 sessions * 1.5h
  })

  it('correctly calculates daily group hours', () => {
    const hours = getGroupDailyHours(mockSessions, 'g1', 'Saturday', mockTimeslots)
    expect(hours).toBe(3.0)
  })

  it('enforces amphitheatre requirement for groups > 90 students', () => {
    const amphi: Room = { id: 'r1', type: 'amphitheatre', capacity: 200 } as Room
    const classroom: Room = { id: 'r2', type: 'classroom', capacity: 40 } as Room

    // > 90 must use amphi
    expect(checkRoomType(amphi, 'lecture', 95)).toBe(true)
    expect(checkRoomType(classroom, 'lecture', 95)).toBe(false)
    
    // <= 90 can use amphi for lectures
    expect(checkRoomType(amphi, 'lecture', 30)).toBe(true)
  })

  it('enforces room-type mapping (TP -> Lab, TD -> Classroom)', () => {
    const lab: Room = { id: 'r3', type: 'lab', capacity: 30 } as Room
    const classroom: Room = { id: 'r4', type: 'classroom', capacity: 30 } as Room

    expect(checkRoomType(lab, 'tp', 20)).toBe(true)
    expect(checkRoomType(classroom, 'tp', 20)).toBe(false)
    
    expect(checkRoomType(classroom, 'td', 20)).toBe(true)
    expect(checkRoomType(lab, 'td', 20)).toBe(false)
  })
})
