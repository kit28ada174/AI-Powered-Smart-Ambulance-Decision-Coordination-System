from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

# Enums
class AmbulanceStatus(str, Enum):
    AVAILABLE = "AVAILABLE"
    DISPATCHED = "DISPATCHED"
    EN_ROUTE = "EN_ROUTE"
    BUSY = "BUSY"
    MAINTENANCE = "MAINTENANCE"

class NotificationStatus(str, Enum):
    PENDING = "PENDING"
    ACCEPTED = "ACCEPTED"
    REJECTED = "REJECTED"
    DIVERSION_REQUESTED = "DIVERSION_REQUESTED"

class SignalStatus(str, Enum):
    NORMAL = "NORMAL"
    PREEMPTED = "PREEMPTED"
    EMERGENCY_CORRIDOR = "EMERGENCY_CORRIDOR"

# Base Models
class EmergencyRequest(BaseModel):
    type: str
    description: str
    location: str
    latitude: float
    longitude: float

class PriorityPredictionRequest(BaseModel):
    description: str

class PriorityPredictionResponse(BaseModel):
    score: float
    category: str

class AllocationRequest(BaseModel):
    emergency_id: int
    ambulance_id: Optional[int] = None # If None, system auto-allocates

class AllocationResponse(BaseModel):
    emergency_id: int
    ambulance_id: int
    status: str
    eta_mins: int

class HospitalRecommendationRequest(BaseModel):
    emergency_id: int

class HospitalRecommendationResponse(BaseModel):
    hospital_id: int
    name: str
    distance_km: float
    eta_mins: int
    reason: str

class RouteSimulationRequest(BaseModel):
    emergency_id: int
    ambulance_id: int
    hospital_id: int

class GreenCorridorRequest(BaseModel):
    route_id: int
    sector_ids: List[str]

class HospitalNotificationRequest(BaseModel):
    emergency_id: int
    hospital_id: int
    message: str

class AnalyticsResponse(BaseModel):
    total_emergencies: int
    avg_response_time: float
    hospital_stats: List[Dict[str, Any]]
    ambulance_utilization: float

# DB Models (Internal)
class Ambulance(BaseModel):
    id: int
    unit_id: str
    latitude: float
    longitude: float
    status: AmbulanceStatus
    battery_level: int
    last_updated: datetime

class Hospital(BaseModel):
    id: int
    name: str
    latitude: float
    longitude: float
    icu_beds: int
    speciality: List[str]
    occupancy_rate: int
    is_active: bool
