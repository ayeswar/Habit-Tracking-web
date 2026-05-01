from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from ..core.database import get_db
from ..schemas import schemas
from ..services.aether_orchestrator import AetherOrchestrator
from ..api.auth import get_current_user
from ..models import models

router = APIRouter(prefix="/pulse", tags=["Social"])

@router.get("/feed", response_model=List[schemas.Post])
async def get_global_pulse_feed(
    limit: int = 20, 
    offset: int = 0,
    db: Session = Depends(get_db)
):
    posts = db.query(models.Post).order_by(models.Post.created_at.desc()).limit(limit).offset(offset).all()
    # Manual mapping for simplicity in this version
    results = []
    for p in posts:
        results.append(schemas.Post(
            id=p.id,
            content=p.content,
            ignites=p.ignites,
            echoes=p.echoes,
            user_id=p.user_id,
            username=p.author.username,
            user_rank=p.author.rank,
            streak=p.author.streak,
            created_at=p.created_at
        ))
    return results

@router.post("/transmit", response_model=schemas.Post)
async def transmit_pulse_update(
    content: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    orchestrator = AetherOrchestrator(db)
    return await orchestrator.create_pulse_post(current_user.id, content)

@router.post("/ignite/{post_id}")
async def ignite_post_protocol(
    post_id: str,
    db: Session = Depends(get_db)
):
    orchestrator = AetherOrchestrator(db)
    success = await orchestrator.ignite_post(post_id)
    if not success:
        raise HTTPException(status_code=404, detail="Pulse update not found.")
    return {"status": "IGNITE_SUCCESS"}

@router.post("/echo/{post_id}")
async def echo_post_protocol(
    post_id: str,
    content: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    comment = models.Comment(
        id=f"CMT-{uuid.uuid4().hex[:8].upper()}",
        post_id=post_id,
        user_id=current_user.id,
        content=content
    )
    db.add(comment)
    db.commit()
    return {"status": "ECHO_SUCCESS"}
