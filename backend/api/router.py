from fastapi import APIRouter
from api.endpoints import emergency, dispatch, hospital, simulation, analytics

api_router = APIRouter()

api_router.include_router(emergency.router, tags=["Emergency"])
api_router.include_router(dispatch.router, tags=["Dispatch"])
api_router.include_router(hospital.router, tags=["Hospital"])
api_router.include_router(simulation.router, tags=["Simulation"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["Analytics"])
