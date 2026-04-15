import { describe, it, expect, bench } from 'vitest'
import { greedySchedule } from '../../server/utils/scheduler/greedy'
import type { ScheduleEntities, Course, Teacher, Room, Group, Timeslot, CourseTeacherAssignment, TeacherUnavailability } from '../../types/index'
import crypto from 'crypto'

// Utility to generate random UUID
const uu = () => crypto.randomUUID()

function generateSyntheticEntities(
  courseCount: number,
  teacherCount: number,
  roomCount: number,
  groupCount: number
): ScheduleEntities {
  const teachers: Teacher[] = Array.from({ length: teacherCount }).map((_, i) => ({
    id: uu(), full_name: `T${i}`, email: `t${i}@u.edu`,
    department_id: uu(), specializations: ['A'], max_hours_per_week: 20
  }))

  const rooms: Room[] = Array.from({ length: roomCount }).map((_, i) => ({
    id: uu(), building_id: uu(), code: `R${i}`, type: 'amphitheatre', capacity: 100
  }))

  const groups: Group[] = Array.from({ length: groupCount }).map((_, i) => ({
    id: uu(), level_id: uu(), name: `G${i}`, headcount: 30
  }))

  const courses: Course[] = Array.from({ length: courseCount }).map((_, i) => ({
    id: uu(), name: `C${i}`, code: `CODE${i}`, level_id: uu(), department_id: uu(),
    num_lectures: 1, num_td: 2, num_tp: 0
  }))

  const assignments: CourseTeacherAssignment[] = courses.map((c, i) => ({
    id: uu(),
    course_id: c.id,
    group_id: groups[i % groups.length].id,
    teacher_id: teachers[i % teachers.length].id
  }))

  const days = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday']
  const timeslots: Timeslot[] = []
  
  days.forEach(day => {
    for (let slot_index = 0; slot_index < 6; slot_index++) {
      timeslots.push({
        id: uu(),
        day,
        slot_index,
        start_time: '08:00',
        end_time: '09:30'
      })
    }
  })

  return {
    courses,
    teachers,
    rooms,
    groups,
    assignments,
    timeslots,
    unavailability: []
  }
}

describe('Engine Load Tests', () => {
  it('should process a huge dataset within 3 seconds', async () => {
    // Large synthetic scenario
    // 300 Assignments, 50 Teachers, 30 Rooms, 30 Groups
    // With 1 lecture and 2 TD per course, that's 900 sessions to place!
    const entities = generateSyntheticEntities(300, 50, 30, 30)
    
    const startTime = performance.now()
    const { sessions, conflicts } = await greedySchedule(entities)
    const endTime = performance.now()
    
    const duration = endTime - startTime
    
    console.log(`Placed ${sessions.length} sessions with ${conflicts.length} conflicts.`)
    console.log(`Time taken: ${duration.toFixed(2)}ms`)
    
    // Engine must not timeout node JS (typically < 3-5 seconds for big datasets)
    expect(duration).toBeLessThan(3500) 
  })
})
