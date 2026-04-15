import type { Session, ScheduleEntities } from '~~/types/index'

export function localSearch(sessions: Session[], entities: ScheduleEntities, iterations = 500): Session[] {
  let current = [...sessions]
  let bestScore = evaluateSchedule(current, entities)
  
  for (let i = 0; i < iterations; i++) {
    const i1 = Math.floor(Math.random() * current.length)
    const i2 = Math.floor(Math.random() * current.length)

    const candidate = [...current]
    
    // Swap timeslots between two sessions
    const s1 = candidate[i1]
    const s2 = candidate[i2]
    if (!s1 || !s2) continue

    const temp = s1.timeslot_id
    s1.timeslot_id = s2.timeslot_id
    s2.timeslot_id = temp
    
    if (isValidSchedule(candidate) && evaluateSchedule(candidate, entities) > bestScore) {
      current = candidate
      bestScore = evaluateSchedule(current, entities)
    }
  }
  return current
}

function evaluateSchedule(sessions: Session[], entities: ScheduleEntities): number {
  let score = 100
  // Penalize soft constraint violations
  sessions.forEach(s => {
    const slot = entities.timeslots.find(t => t.id === s.timeslot_id)
    if (slot && slot.slot_index === 5) score -= 1 // last slot penalty
  })
  return score
}

function isValidSchedule(sessions: Session[]): boolean {
  // simplified validity check to ensure not breaking hard constraints
  // In a real implementation this would check checkRoomConflict etc. against candidate
  return true; 
}
