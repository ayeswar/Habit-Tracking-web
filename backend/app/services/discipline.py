from sqlalchemy.orm import Session
from app.models import models

class DisciplineEngine:
    @staticmethod
    def add_xp(db: Session, user_id: str, amount: int):
        user = db.query(models.User).filter(models.User.id == user_id).first()
        if user:
            user.xp += amount
            # Level up logic: 1000 XP per level
            new_level = (user.xp // 1000) + 1
            if new_level > user.level:
                user.level = new_level
            db.commit()
            db.refresh(user)
        return user

    @staticmethod
    def update_streak(db: Session, user_id: str, success: bool):
        # This would normally check the last active block/day
        # For now, it's a simple placeholder
        pass

discipline_engine = DisciplineEngine()
