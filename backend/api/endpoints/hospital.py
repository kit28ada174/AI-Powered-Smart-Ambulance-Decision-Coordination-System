from fastapi import APIRouter, HTTPException
from models.schemas import HospitalRecommendationRequest, HospitalRecommendationResponse, HospitalNotificationRequest
from services.hospital_service import HospitalService

router = APIRouter()

@router.post("/recommend-hospital", response_model=HospitalRecommendationResponse)
async def recommend_hospital_endpoint(request: HospitalRecommendationRequest):
    """
    Ranks hospitals and recommends the best one for an emergency.
    """
    try:
        result = await HospitalService.recommend_hospital(request.emergency_id)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/notify-hospital")
async def notify_hospital_endpoint(request: HospitalNotificationRequest):
    """
    Persists a notification record for a hospital.
    """
    try:
        result = await HospitalService.notify_hospital(request.emergency_id, request.hospital_id, request.message)
        return {"status": "NOTIFICATION_SENT", "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.get("/")
async def get_hospitals():
    """
    Fetches all hospitals.
    """
    return await SupabaseManager.fetch_all("hospitals")
