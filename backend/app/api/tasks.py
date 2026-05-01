from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models import models
from app.schemas import schemas
from typing import List
from uuid import UUID

router = APIRouter()

@router.get("/", response_model=List[schemas.Task])
def get_tasks(user_id: UUID, db: Session = Depends(get_db)):
    return db.query(models.Task).filter(models.Task.user_id == user_id).all()

@router.post("/", response_model=schemas.Task)
def create_task(task_in: schemas.TaskCreate, user_id: UUID, db: Session = Depends(get_db)):
    db_task = models.Task(
        **task_in.dict(),
        user_id=user_id
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

@router.patch("/{task_id}", response_model=schemas.Task)
def update_task(task_id: UUID, task_update: dict, db: Session = Depends(get_db)):
    db_task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    for key, value in task_update.items():
        setattr(db_task, key, value)
    
    db.commit()
    db.refresh(db_task)
    return db_task
