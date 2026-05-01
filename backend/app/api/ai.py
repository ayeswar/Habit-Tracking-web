from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.ai_commander import commander
from uuid import UUID

router = APIRouter()

@router.get("/briefing")
async def get_briefing(user_id: UUID, db: Session = Depends(get_db)):
    # In a real app, we would fetch user stats from DB here
    user_stats = {"level": 4, "streak": 12}
    analytics = [{"date": "2024-05-01", "focus": 88}]
    
    briefing = await commander.generate_briefing(user_stats, analytics)
    return {"briefing": briefing}
