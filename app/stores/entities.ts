import { defineStore } from 'pinia'
import type { Room, Teacher, Course, Group, Timeslot } from '~~/types/index'

export const useEntitiesStore = defineStore('entities', {
  state: () => ({
    rooms: [] as Room[],
    teachers: [] as Teacher[],
    courses: [] as Course[],
    groups: [] as Group[],
    timeslots: [] as Timeslot[]
  }),
  actions: {
    async fetchAll() {
      const supabase = useSupabaseClient()
      
      const [rRes, tRes, cRes, gRes, tsRes] = await Promise.all([
        supabase.from('rooms').select('*'),
        supabase.from('teachers').select('*'),
        supabase.from('courses').select('*'),
        supabase.from('groups').select('*'),
        supabase.from('timeslots').select('*').order('day').order('slot_index')
      ])
      
      if (rRes.data) this.rooms = rRes.data
      if (tRes.data) this.teachers = tRes.data
      if (cRes.data) this.courses = cRes.data
      if (gRes.data) this.groups = gRes.data
      if (tsRes.data) this.timeslots = tsRes.data
    }
  }
})
