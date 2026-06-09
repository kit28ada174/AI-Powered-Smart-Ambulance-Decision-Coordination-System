from fastapi import APIRouter, HTTPException
from models.schemas import AnalyticsResponse
from services.analytics_service import AnalyticsService

router = APIRouter()

@router.get("/", response_model=AnalyticsResponse)
async def get_analytics_endpoint():
    """
    Returns aggregated analytics for the system.
    """
    try:
        result = await AnalyticsService.get_analytics()
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal Server Error")
