from fastapi import APIRouter, HTTPException
from typing import List
from models.schemas import EmergencyRequest, EmergencyRequestBase
from datetime import datetime

import random
from services.ai_service import AIService
from services.route_service import RouteService

router = APIRouter()

from services.db_service import DBService
from services.geo_service import GeoService

router = APIRouter()

@router.post("/", response_model=EmergencyRequest)
async def create_request(request: EmergencyRequestBase):
    # 1. AI Priority Prediction
    ai_result = AIService.predict_priority(request.description)
    
    # 2. Geocode Incident Location
    incident_coords = GeoService.geocode(request.location)
    
    # 3. Get Data from DB for Decision Support
    mock_ambulances = await DBService.get_ambulances()
    hospitals = await DBService.get_hospitals()
    
    # 4. AI Decisions
    rec_hospital = AIService.recommend_hospital(incident_coords, request.description, hospitals)
    assignment = AIService.assign_ambulance(incident_coords, mock_ambulances)
    
    # 5. Persist Request & Mission
    new_request_data = {
        **request.dict(),
        "status": "Dispatching",
        "assigned_ambulance_id": assignment.get("unit_id", "PENDING"),
        "target_hospital_id": 1, # Default hospital index for MVP
        "priority_score": ai_result["score"] / 10.0,
        "estimated_arrival_minutes": assignment.get("eta_mins", 10),
    }
    
    saved_request = await DBService.save_request(new_request_data)
    
    # 6. Create Mission Record
    if assignment.get("unit_id") != "PENDING":
        mission_data = {
            "request_id": saved_request["id"],
            "ambulance_id": assignment["unit_id"],
            "hospital_id": 1,
            "status": "En Route",
            "start_time": saved_request["timestamp"],
            "estimated_arrival": saved_request["timestamp"] # Simplified for demo
        }
        await DBService.create_mission(mission_data)

    return EmergencyRequest(
        id=saved_request["id"],
        timestamp=datetime.fromisoformat(saved_request["timestamp"]),
        **saved_request
    )

@router.get("/", response_model=List[EmergencyRequest])
async def get_requests():
    return MOCK_REQUESTS
