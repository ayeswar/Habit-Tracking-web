from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..schemas import schemas
from ..services.aether_orchestrator import AetherOrchestrator
from ..api.auth import get_current_user
from ..models import models

router = APIRouter(prefix="/neural", tags=["Intelligence"])

@router.post("/query", response_model=schemas.IntelligenceResponse)
async def neural_query(
    query: schemas.IntelligenceQuery, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    orchestrator = AetherOrchestrator(db)
    return await orchestrator.agent_query(query)

@router.post("/mission/initiate", response_model=schemas.Mission)
async def initiate_mission_protocol(
    mission_data: schemas.MissionCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    orchestrator = AetherOrchestrator(db)
    return await orchestrator.initiate_mission(current_user.id, mission_data)

@router.get("/mission/status/{mission_id}", response_model=schemas.Mission)
async def get_mission_status(
    mission_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    mission = db.query(models.Mission).filter(models.Mission.id == mission_id).first()
    if not mission:
        raise HTTPException(status_code=404, detail="Mission manifest not found.")
    return mission

@router.get("/system/health", response_model=schemas.SystemHealth)
async def get_aether_health(db: Session = Depends(get_db)):
    orchestrator = AetherOrchestrator(db)
    return await orchestrator.get_system_health()

@router.post("/telemetry/sync")
async def sync_neural_telemetry(
    neural_load: float, 
    stability: float,
    db: Session = Depends(get_db)
):
    orchestrator = AetherOrchestrator(db)
    await orchestrator.update_telemetry(neural_load, stability)
    return {"status": "SYNC_SUCCESS"}
