from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models import models
from app.schemas import schemas
from typing import List, Dict
from uuid import UUID
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/summary", response_model=Dict)
def get_summary(user_id: UUID, db: Session = Depends(get_db)):
    # Mock data for now, would aggregate from sessions/blocks
    return {
        "execution_score": 92,
        "focus_score": 88,
        "wasted_time": "1h 15m",
        "consistency_score": 95
    }

@router.get("/trends", response_model=List[Dict])
def get_trends(user_id: UUID, db: Session = Depends(get_db)):
    # Mock daily data for the last 7 days
    trends = []
    for i in range(7):
        date = (datetime.utcnow() - timedelta(days=i)).strftime("%Y-%m-%d")
        trends.append({
            "date": date,
            "focus": 70 + (i * 5) % 30,
            "discipline": 80 + (i * 3) % 20
        })
    return sorted(trends, key=lambda x: x["date"])
