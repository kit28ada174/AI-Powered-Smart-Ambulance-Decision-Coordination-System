from fastapi import APIRouter, HTTPException
from typing import List
from models.schemas import Ambulance
from services.db_service import DBService

router = APIRouter()

@router.get("/", response_model=List[Ambulance])
async def get_ambulances():
    return await DBService.get_ambulances()

@router.get("/{unit_id}", response_model=Ambulance)
async def get_ambulance(unit_id: str):
    ambulances = await DBService.get_ambulances()
    for amb in ambulances:
        if amb["unit_id"] == unit_id:
            return amb
    raise HTTPException(status_code=404, detail="Ambulance not found")
