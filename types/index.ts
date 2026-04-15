export type SessionType = 'lecture' | 'td' | 'tp'
export type RoomType = 'amphitheatre' | 'classroom' | 'lab'
export type ConflictCode = 'ROOM_DOUBLE_BOOK' | 'TEACHER_OVERLOAD' | 'TEACHER_DOUBLE_BOOK' | 
  'GROUP_OVERLAP' | 'WRONG_ROOM_TYPE' | 'CAPACITY_EXCEEDED' | 'CONSECUTIVE_LIMIT' |
  'GROUP_DAILY_OVERLOAD' | 'ROOM_TYPE_MISMATCH' | 'ROOM_CAPACITY_VIOLATION' | 'UNPLACED_SESSION'
export type UserRole = 'admin' | 'department_head' | 'teacher' | 'student'

export interface Building { 
  id: string; 
  name: string; 
  location: string 
}

export interface Room { 
  id: string; 
  building_id: string; 
  code: string; 
  type: RoomType; 
  capacity: number 
}

export interface Department { 
  id: string; 
  name: string; 
  code: string 
}

export interface Level { 
  id: string; 
  department_id: string; 
  name: string 
}

export interface Group { 
  id: string; 
  level_id: string; 
  name: string; 
  headcount: number 
}

export interface SubGroup { 
  id: string; 
  group_id: string; 
  name: string; 
  type: 'td' | 'tp' 
}

export interface Teacher { 
  id: string; 
  full_name: string; 
  email: string; 
  department_id: string;
  specializations: string[]; 
  max_hours_per_week: number 
}

export interface TeacherUnavailability { 
  id: string; 
  teacher_id: string; 
  day: string; 
  slot_index: number 
}

export interface Timeslot { 
  id: string; 
  day: string; 
  slot_index: number; 
  start_time: string; 
  end_time: string 
}

export interface Course { 
  id: string; 
  name: string; 
  code: string; 
  level_id: string; 
  department_id: string;
  num_lectures: number; 
  num_td: number; 
  num_tp: number 
}

export interface CourseTeacherAssignment { 
  id: string; 
  course_id: string; 
  group_id: string; 
  teacher_id: string 
}

export interface Schedule { 
  id: string; 
  name: string; 
  generated_at: string; 
  status: string; 
  conflict_count: number 
}

export interface Session {
  id: string; 
  schedule_id: string; 
  course_id: string; 
  teacher_id: string;
  room_id: string; 
  group_id: string; 
  sub_group_id?: string;
  timeslot_id: string; 
  type: SessionType; 
  is_manual_override: boolean;
  // Joined fields for display:
  course?: Course; 
  teacher?: Teacher; 
  room?: Room; 
  group?: Group; 
  timeslot?: Timeslot
  
}

export interface Conflict {
  id: string; 
  schedule_id: string; 
  conflict_code: ConflictCode;
  severity: 'error' | 'warning'; 
  description: string; 
  session_ids: string[]; 
  resolved: boolean
}

export interface ScheduleEntities {
  rooms: Room[];
  teachers: Teacher[];
  courses: Course[];
  groups: Group[];
  timeslots: Timeslot[];
  assignments: CourseTeacherAssignment[];
  unavailability: TeacherUnavailability[];
}

export interface ScheduleResult {
  sessions: Partial<Session>[];
  conflicts: Partial<Conflict>[];
}
