import { describe, it, expect } from 'vitest'
import { greedySchedule } from '~~/server/utils/scheduler/greedy'
import type { ScheduleEntities } from '~~/types'

describe('Greedy Scheduling Engine v3.0', () => {
  const mockEntities: ScheduleEntities = {
    buildings: [],
    rooms: [
      { id: 'r1', type: 'amphitheatre', capacity: 100 } as any,
      { id: 'r2', type: 'classroom', capacity: 40 } as any
    ],
    teachers: [
      { id: 't1', full_name: 'Prof. X', max_hours_per_week: 20 } as any
    ],
    courses: [
      { id: 'c1', name: 'Large Lecture', code: 'L1', num_lectures: 1, num_td: 0, num_tp: 0 } as any,
      { id: 'c2', name: 'Small TD', code: 'S1', num_lectures: 0, num_td: 1, num_tp: 0 } as any
    ],
    groups: [
      { id: 'g_big', name: 'Big Group', headcount: 95 } as any,
      { id: 'g_small', name: 'Small Group', headcount: 20 } as any
    ],
    timeslots: [
      { id: 'ts1', day: 'Saturday', slot_index: 0 } as any,
      { id: 'ts2', day: 'Saturday', slot_index: 1 } as any,
      { id: 'ts3', day: 'Saturday', slot_index: 2 } as any,
      { id: 'ts4', day: 'Saturday', slot_index: 3 } as any,
      { id: 'ts5', day: 'Sunday', slot_index: 0 } as any,
      { id: 'ts6', day: 'Sunday', slot_index: 1 } as any,
      { id: 'ts7', day: 'Sunday', slot_index: 2 } as any,
      { id: 'ts8', day: 'Sunday', slot_index: 3 } as any,
      { id: 'ts9', day: 'Monday', slot_index: 0 } as any,
      { id: 'ts10', day: 'Monday', slot_index: 1 } as any
    ],
    assignments: [
      { course_id: 'c1', group_id: 'g_big', teacher_id: 't1' },
      { course_id: 'c2', group_id: 'g_small', teacher_id: 't1' }
    ],
    unavailability: []
  }

  it('prioritizes larger groups (mass-priority heuristic)', async () => {
    // In our test, c1 (Large) should be placed before c2
    const result = await greedySchedule(mockEntities)
    
    expect(result.sessions.length).toBeGreaterThan(0)
    const bigGroupSession = result.sessions.find(s => s.group_id === 'g_big')
    expect(bigGroupSession?.room_id).toBe('r1') // Must be in the amphi
  })

  it('strictly enforces the 9h teacher weekly limit', async () => {
    // Overload the teacher with 7 sessions (7 * 1.5 = 10.5h > 9h)
    const overloadEntities = JSON.parse(JSON.stringify(mockEntities))
    overloadEntities.courses[0].num_lectures = 7 // One teacher, many sessions
    
    const result = await greedySchedule(overloadEntities)
    
    // Total sessions should cap at 6 (exactly 9h)
    expect(result.sessions.filter(s => s.teacher_id === 't1').length).toBe(6)
    expect(result.conflicts.some(c => c.conflict_code === 'UNPLACED_SESSION')).toBe(true)
  })

  it('strictly enforces the 6h daily group limit', async () => {
    // Overload a single group with 5 lectures
    const overloadEntities = JSON.parse(JSON.stringify(mockEntities))
    overloadEntities.courses[0].num_lectures = 5 
    
    const result = await greedySchedule(overloadEntities)
    
    // Group sessions by day
    const sessionsByDay: Record<string, number> = {}
    result.sessions.filter(s => s.group_id === 'g_big').forEach(s => {
      const ts = overloadEntities.timeslots.find(t => t.id === s.timeslot_id)
      if (ts) sessionsByDay[ts.day] = (sessionsByDay[ts.day] || 0) + 1
    })

    // No single day should have more than 4 sessions (4 * 1.5 = 6h)
    Object.values(sessionsByDay).forEach(count => {
      expect(count).toBeLessThanOrEqual(4)
    })

    // The 5th session should have been pushed to Sunday
    expect(sessionsByDay['Saturday']).toBe(4)
    expect(sessionsByDay['Sunday']).toBe(1)
  })
})
