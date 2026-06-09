from fastapi import APIRouter, HTTPException
from models.schemas import EmergencyRequest, PriorityPredictionRequest, PriorityPredictionResponse
from services.db_service import SupabaseManager
from services.ai_service import AIService
from datetime import datetime

router = APIRouter()

@router.post("/request")
async def create_emergency_request(request: EmergencyRequest):
    """
    Submits a new emergency request to the system.
    """
    # 1. AI Priority Scoring
    priority_result = AIService.predict_priority(request.description)
    
    # 2. Persist to Supabase
    data = {
        "type": request.type,
        "description": request.description,
        "location": request.location,
        "latitude": request.latitude,
        "longitude": request.longitude,
        "priority_score": priority_result["score"] / 10.0,
        "status": "PENDING",
        "created_at": datetime.now().isoformat()
    }
    emergency = await SupabaseManager.insert("emergencies", data)
    return {
        "id": emergency["id"],
        "status": "EMERGENCY_LOGGED",
        "priority": priority_result["label"],
        "data": emergency
    }

@router.get("/")
async def get_emergencies():
    """
    Fetches all emergency requests.
    """
    return await SupabaseManager.fetch_all("emergencies")

@router.post("/predict-priority", response_model=PriorityPredictionResponse)
async def predict_priority(request: PriorityPredictionRequest):
    """
    Predicts the priority of an emergency based on its description.
    """
    result = AIService.predict_priority(request.description)
    return {
        "score": float(result["score"]),
        "category": result["label"]
    }
