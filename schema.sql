-- Run this in your Supabase SQL Editor

-- 1. Create Tables
CREATE TABLE buildings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    location TEXT
);

CREATE TABLE rooms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    building_id UUID REFERENCES buildings(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('amphitheatre', 'classroom', 'lab')),
    capacity INTEGER NOT NULL DEFAULT 30
);

CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE
);

CREATE TABLE levels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    name TEXT NOT NULL
);

CREATE TABLE groups (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    level_id UUID REFERENCES levels(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    headcount INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE teachers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    email TEXT UNIQUE,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    specializations TEXT[],
    max_hours_per_week INTEGER DEFAULT 20
);

CREATE TABLE teacher_unavailability (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    teacher_id UUID REFERENCES teachers(id) ON DELETE CASCADE,
    day TEXT NOT NULL,
    slot_index INTEGER NOT NULL
);

CREATE TABLE timeslots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    day TEXT NOT NULL,
    slot_index INTEGER NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL
);

CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    code TEXT NOT NULL,
    level_id UUID REFERENCES levels(id) ON DELETE CASCADE,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    num_lectures INTEGER DEFAULT 0,
    num_td INTEGER DEFAULT 0,
    num_tp INTEGER DEFAULT 0
);

CREATE TABLE course_teacher_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
    teacher_id UUID REFERENCES teachers(id) ON DELETE CASCADE
);

CREATE TABLE schedules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status TEXT DEFAULT 'draft',
    conflict_count INTEGER DEFAULT 0
);

CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    schedule_id UUID REFERENCES schedules(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id),
    teacher_id UUID REFERENCES teachers(id),
    room_id UUID REFERENCES rooms(id),
    group_id UUID REFERENCES groups(id),
    timeslot_id UUID REFERENCES timeslots(id),
    type TEXT NOT NULL CHECK (type IN ('lecture', 'td', 'tp')),
    is_manual_override BOOLEAN DEFAULT FALSE
);

CREATE TABLE conflicts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    schedule_id UUID REFERENCES schedules(id) ON DELETE CASCADE,
    conflict_code TEXT NOT NULL,
    severity TEXT NOT NULL CHECK (severity IN ('error', 'warning')),
    description TEXT,
    session_ids UUID[] DEFAULT '{}',
    resolved BOOLEAN DEFAULT FALSE
);

-- 2. Indexes
CREATE INDEX idx_sessions_schedule ON sessions(schedule_id);
CREATE INDEX idx_sessions_timeslot ON sessions(timeslot_id);
CREATE INDEX idx_sessions_teacher ON sessions(teacher_id);
CREATE INDEX idx_sessions_room ON sessions(room_id);
CREATE INDEX idx_sessions_group ON sessions(group_id);

-- 3. Seed Timeslots
INSERT INTO timeslots (id, day, slot_index, start_time, end_time) VALUES
(uuid_generate_v4(), 'Monday', 0, '08:00', '09:30'),
(uuid_generate_v4(), 'Monday', 1, '09:30', '11:00'),
(uuid_generate_v4(), 'Monday', 2, '11:00', '12:30'),
(uuid_generate_v4(), 'Monday', 3, '13:30', '15:00'),
(uuid_generate_v4(), 'Monday', 4, '15:00', '16:30'),
(uuid_generate_v4(), 'Monday', 5, '16:30', '18:00');
-- RLS can be added via the Supabase Dashboard
