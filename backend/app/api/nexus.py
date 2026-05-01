from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..schemas import schemas
from ..services.aether_orchestrator import AetherOrchestrator
from ..api.auth import get_current_user
from ..models import models

router = APIRouter(prefix="/nexus", tags=["Marketplace"])

@router.get("/tools", response_model=List[schemas.MarketplaceTool])
async def list_available_tools(
    category: Optional[str] = None, 
    db: Session = Depends(get_db)
):
    query = db.query(models.MarketplaceTool)
    if category:
        query = query.filter(models.MarketplaceTool.category == category)
    return query.all()

@router.post("/tools/register", response_model=schemas.MarketplaceTool)
async def register_nexus_tool(
    tool_data: schemas.MarketplaceToolBase,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    orchestrator = AetherOrchestrator(db)
    return await orchestrator.register_tool(current_user.id, tool_data)

@router.post("/tools/install/{tool_id}")
async def install_tool_protocol(
    tool_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    orchestrator = AetherOrchestrator(db)
    success = await orchestrator.install_tool(current_user.id, tool_id)
    if not success:
        raise HTTPException(status_code=400, detail="Installation failed. Insufficient XP or invalid tool ID.")
    return {"status": "INSTALL_SUCCESS"}

@router.get("/user/installed", response_model=List[schemas.MarketplaceTool])
async def get_user_installed_tools(
    current_user: models.User = Depends(get_current_user)
):
    return current_user.installed_tools
