from fastapi import APIRouter, HTTPException
from models.schemas import AllocationRequest, AllocationResponse
from services.allocation_service import AllocationService

router = APIRouter()

@router.post("/allocate-ambulance", response_model=AllocationResponse)
async def allocate_ambulance_endpoint(request: AllocationRequest):
    """
    Allocates an ambulance to an emergency.
    """
    try:
        result = await AllocationService.allocate_ambulance(request.emergency_id, request.ambulance_id)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal Server Error")

@router.get("/")
async def get_ambulances():
    """
    Fetches all ambulances.
    """
    return await SupabaseManager.fetch_all("ambulances")
