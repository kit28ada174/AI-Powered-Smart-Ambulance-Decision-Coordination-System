from fastapi import APIRouter, HTTPException
from models.schemas import RouteSimulationRequest, GreenCorridorRequest
from services.simulation_service import SimulationService

router = APIRouter()

@router.post("/simulate-route")
async def simulate_route_endpoint(request: RouteSimulationRequest):
    """
    Calculates the optimal route and persists it to the database.
    """
    try:
        result = await SimulationService.simulate_route(request.emergency_id, request.ambulance_id, request.hospital_id)
        return {"status": "ROUTE_SIMULATED", "data": result}
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/simulate-green-corridor")
async def simulate_green_corridor_endpoint(request: GreenCorridorRequest):
    """
    Simulates traffic signal preemption for a series of junctions.
    """
    try:
        result = await SimulationService.simulate_green_corridor(request.route_id, request.sector_ids)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal Server Error")
