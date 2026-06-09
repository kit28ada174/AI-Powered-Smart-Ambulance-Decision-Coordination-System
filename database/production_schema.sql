-- AI-Powered Smart Ambulance System: Production Schema
-- Context: Tamil Nadu (Chennai), India

-- 1. DROP TABLES IF EXISTS (For clean initialization)
DROP TABLE IF EXISTS analytics_logs CASCADE;
DROP TABLE IF EXISTS traffic_signal_simulations CASCADE;
DROP TABLE IF EXISTS hospital_notifications CASCADE;
DROP TABLE IF EXISTS route_recommendations CASCADE;
DROP TABLE IF EXISTS emergencies CASCADE;
DROP TABLE IF EXISTS hospitals CASCADE;
DROP TABLE IF EXISTS ambulances CASCADE;

-- 2. ENUMS
CREATE TYPE ambulance_status AS ENUM ('AVAILABLE', 'DISPATCHED', 'EN_ROUTE', 'BUSY', 'MAINTENANCE');
CREATE TYPE notification_status AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED', 'DIVERSION_REQUESTED');
CREATE TYPE signal_status AS ENUM ('NORMAL', 'PREEMPTED', 'EMERGENCY_CORRIDOR');

-- 3. TABLES

-- Ambulances Table
CREATE TABLE ambulances (
    id SERIAL PRIMARY KEY,
    unit_id VARCHAR(50) UNIQUE NOT NULL,
    latitude DECIMAL(9,6) NOT NULL,
    longitude DECIMAL(9,6) NOT NULL,
    status ambulance_status DEFAULT 'AVAILABLE',
    equipment JSONB, -- list of specialized equipment (Ventilator, AED, etc.)
    battery_level INT CHECK (battery_level BETWEEN 0 AND 100),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Hospitals Table
CREATE TABLE hospitals (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    latitude DECIMAL(9,6) NOT NULL,
    longitude DECIMAL(9,6) NOT NULL,
    icu_beds INT NOT NULL DEFAULT 0,
    speciality VARCHAR(100)[], -- ARRAY of specialities (Cardiac, Trauma, Pediatric)
    occupancy_rate INT DEFAULT 0 CHECK (occupancy_rate BETWEEN 0 AND 100),
    is_active BOOLEAN DEFAULT TRUE,
    contact_number VARCHAR(20)
);

-- Emergencies (Incoming Requests)
CREATE TABLE emergencies (
    id SERIAL PRIMARY KEY,
    type VARCHAR(50) NOT NULL,
    description TEXT,
    location VARCHAR(255) NOT NULL,
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6),
    heart_rate INT,
    oxygen_level INT,
    priority_score DECIMAL(3,2), -- 0.00 to 1.00 (calculated by AI)
    status VARCHAR(50) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Route Recommendations
CREATE TABLE route_recommendations (
    id SERIAL PRIMARY KEY,
    emergency_id INT REFERENCES emergencies(id) ON DELETE CASCADE,
    origin_lat DECIMAL(9,6),
    origin_lon DECIMAL(9,6),
    dest_lat DECIMAL(9,6),
    dest_lon DECIMAL(9,6),
    waypoints JSONB, -- Sequence of coordinates for plotting
    eta_mins INT,
    traffic_factor DECIMAL(3,2), -- e.g. 1.2x delay
    preemption_required BOOLEAN DEFAULT FALSE
);

-- Hospital Notifications (Communication Layer)
CREATE TABLE hospital_notifications (
    id SERIAL PRIMARY KEY,
    emergency_id INT REFERENCES emergencies(id) ON DELETE CASCADE,
    hospital_id INT REFERENCES hospitals(id) ON DELETE CASCADE,
    status notification_status DEFAULT 'PENDING',
    message TEXT,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    responded_at TIMESTAMP
);

-- Traffic Signal Simulations (Green Corridors)
CREATE TABLE traffic_signal_simulations (
    id SERIAL PRIMARY KEY,
    sector_id VARCHAR(20) NOT NULL,
    junction_name VARCHAR(100),
    latitude DECIMAL(9,6),
    longitude DECIMAL(9,6),
    current_status signal_status DEFAULT 'NORMAL',
    last_preempted_at TIMESTAMP,
    duration_secs INT DEFAULT 0
);

-- Analytics Logs (Historical Tracking)
CREATE TABLE analytics_logs (
    id SERIAL PRIMARY KEY,
    event_type VARCHAR(50) NOT NULL,
    mission_id INT, -- Cross-references emergencies.id
    response_time_secs INT,
    distance_km DECIMAL(5,2),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. INDEXES (Performance Optimization)
CREATE INDEX idx_hospital_coords ON hospitals (latitude, longitude);
CREATE INDEX idx_ambulance_status ON ambulances (status);
CREATE INDEX idx_emergency_priority ON emergencies (priority_score DESC);
CREATE INDEX idx_analytics_ts ON analytics_logs (timestamp);

-- 5. SAMPLE DATA (Tamil Nadu Context - Chennai)

-- Inserting Hospitals in Chennai
INSERT INTO hospitals (name, latitude, longitude, icu_beds, speciality, occupancy_rate, contact_number) VALUES
('Apollo Hospitals, Greams Road', 13.0606, 80.2514, 45, '{"CARDIAC", "NEPHROLOGY", "TRAUMA"}', 85, '+91-44-28293333'),
('Rajiv Gandhi Government General Hospital', 13.0815, 80.2764, 120, '{"GENERAL", "TRAUMA", "PEDIATRIC"}', 65, '+91-44-25305000'),
('MIOT International', 13.0232, 80.1834, 30, '{"ORTHOPEDIC", "CARDIAC", "TRAUMA"}', 40, '+91-44-45001000'),
('Fortis Malar Hospital', 13.0039, 80.2554, 25, '{"CARDIAC", "GENERAL"}', 75, '+91-44-24914023');

-- Inserting Ambulances in Key Clusters
INSERT INTO ambulances (unit_id, latitude, longitude, status, equipment, battery_level) VALUES
('TN-01-AMB-101', 13.0405, 80.2337, 'AVAILABLE', '{"ventilator": true, "defibrillator": true, "oxygen": true}', 98),
('TN-02-AMB-202', 13.0827, 80.2707, 'DISPATCHED', '{"oxygen": true, "first_aid": true}', 45),
('TN-03-AMB-303', 13.0250, 80.1850, 'AVAILABLE', '{"ventilator": true, "advanced_life_support": true}', 100),
('TN-04-AMB-404', 13.0500, 80.2500, 'AVAILABLE', '{"oxygen": true}', 82);

-- Inserting Sample Emergency Requests
INSERT INTO emergencies (type, description, location, latitude, longitude, heart_rate, oxygen_level, priority_score, status) VALUES
('CRITICAL', 'Severe chest pain, suspected cardiac arrest at Marina Beach.', 'Marina Beach Road', 13.0494, 80.2825, 110, 88, 0.95, 'DISPATCHED'),
('HIGH', 'Road traffic accident near T. Nagar Metro Station.', 'T. Nagar, Chennai', 13.0405, 80.2337, 95, 92, 0.82, 'PENDING');

-- Simulation Data (Major Signal Junctions)
INSERT INTO traffic_signal_simulations (sector_id, junction_name, latitude, longitude, current_status) VALUES
('SEC-A1', 'Anna Salai Junction', 13.0600, 80.2500, 'NORMAL'),
('SEC-B2', 'Mount Road Signal', 13.0700, 80.2600, 'EMERGENCY_CORRIDOR'),
('SEC-C3', 'Central Station Gateway', 13.0820, 80.2750, 'NORMAL');

-- Analytics Mock Logs
INSERT INTO analytics_logs (event_type, mission_id, response_time_secs, distance_km) VALUES
('MISSION_COMPLETED', 1, 480, 5.2),
('MISSION_COMPLETED', 2, 600, 7.8),
('DISPATCH_DELAYED', 3, 120, 0.0);
