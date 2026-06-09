-- SQL Schema for Smart Ambulance Coordination System
-- Database: PostgreSQL (Supabase)

-- 1. Hospitals Table
CREATE TABLE IF NOT EXISTS hospitals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    specialty TEXT,
    total_beds INTEGER DEFAULT 0,
    available_beds INTEGER DEFAULT 0,
    icu_available BOOLEAN DEFAULT TRUE,
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Ambulances Table
CREATE TABLE IF NOT EXISTS ambulances (
    id TEXT PRIMARY KEY,
    status TEXT DEFAULT 'AVAILABLE', -- AVAILABLE, ON_MISSION, MAINTENANCE
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    battery INTEGER DEFAULT 100,
    fuel INTEGER DEFAULT 100,
    equipped_for TEXT[], -- ICU, TRAUMA, BASIC
    staff_on_board TEXT[]
);

-- 3. Emergency Requests Table
CREATE TABLE IF NOT EXISTS emergency_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    caller_phone TEXT NOT NULL,
    location_text TEXT NOT NULL,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    priority_level TEXT, -- CRITICAL, HIGH, MEDIUM
    priority_score INTEGER, -- 1 to 10
    description TEXT,
    transcription TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Missions Table (The link between all entities)
CREATE TABLE IF NOT EXISTS missions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID REFERENCES emergency_requests(id),
    ambulance_id TEXT REFERENCES ambulances(id),
    hospital_id UUID REFERENCES hospitals(id),
    status TEXT DEFAULT 'DISPATCHED', -- DISPATCHED, ON_STREET, AT_HOSPITAL, COMPLETED
    estimated_arrival_mins INTEGER,
    actual_arrival_mins INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE
);
