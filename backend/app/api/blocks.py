from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models import models
from app.schemas import schemas
from uuid import UUID
from datetime import datetime

router = APIRouter()

@router.post("/{block_number}/start", response_model=schemas.WarBlock)
def start_block(block_number: int, user_id: UUID, db: Session = Depends(get_db)):
    # Check if block exists for today
    today = datetime.utcnow().date()
    # Simplified: just create or update the block
    db_block = db.query(models.WarBlock).filter(
        models.WarBlock.user_id == user_id,
        models.WarBlock.block_number == block_number
    ).first()

    if not db_block:
        db_block = models.WarBlock(
            user_id=user_id,
            block_number=block_number,
            status=models.BlockStatusEnum.ACTIVE,
            actual_start=datetime.utcnow()
        )
        db.add(db_block)
    else:
        db_block.status = models.BlockStatusEnum.ACTIVE
        db_block.actual_start = datetime.utcnow()
    
    db.commit()
    db.refresh(db_block)
    return db_block

@router.post("/{block_id}/session", response_model=schemas.Session)
def create_session(block_id: UUID, session_in: schemas.SessionCreate, db: Session = Depends(get_db)):
    db_session = models.Session(
        block_id=block_id,
        **session_in.dict()
    )
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    return db_session
