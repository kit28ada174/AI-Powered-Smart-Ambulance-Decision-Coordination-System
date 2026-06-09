from fastapi import APIRouter, HTTPException
from typing import List
from models.schemas import Hospital
from services.db_service import DBService

router = APIRouter()

@router.get("/", response_model=List[Hospital])
async def get_hospitals():
    return await DBService.get_hospitals()
