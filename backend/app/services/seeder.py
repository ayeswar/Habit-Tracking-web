import uuid
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from ..models import models
from ..core.database import SessionLocal, engine

def seed_aether_data():
    db = SessionLocal()
    try:
        # 1. Check if data exists
        if db.query(models.User).first():
            print("Aether data already exists. Skipping seed.")
            return

        print("Initiating Global Aether Data Seed...")

        # 2. Seed Elite Users
        users = [
            models.User(id=str(uuid.uuid4()), username="COMMANDER_ONE", email="commander@antigravity.ai", rank="ELITE", xp=50000, streak=45),
            models.User(id=str(uuid.uuid4()), username="SOLDIER_X", email="soldier@antigravity.ai", rank="PLATINUM", xp=25000, streak=12),
            models.User(id=str(uuid.uuid4()), username="NEURAL_ARCHITECT", email="architect@antigravity.ai", rank="LEGEND", xp=120000, streak=156),
        ]
        db.add_all(users)
        db.commit()

        # 3. Seed Nexus Tools
        tools = [
            models.MarketplaceTool(
                id=f"TOOL-{uuid.uuid4().hex[:8].upper()}",
                title="Neural Coder v2",
                description="Auto-generate complex backend logic with specialized agents.",
                icon="Code2",
                category="AI_AGENTS",
                price_xp=4200,
                tags=["BACKEND", "AI"],
                install_count=1200,
                developer_id=users[2].id
            ),
            models.MarketplaceTool(
                id=f"TOOL-{uuid.uuid4().hex[:8].upper()}",
                title="Social Oracle",
                description="Predict market trends and optimize engagement metrics.",
                icon="Globe",
                category="SOCIAL",
                price_xp=0,
                tags=["SOCIAL", "DATA"],
                install_count=8500,
                developer_id=users[2].id
            ),
            models.MarketplaceTool(
                id=f"TOOL-{uuid.uuid4().hex[:8].upper()}",
                title="Sentinel DB",
                description="Automated DB scaling and backup protocol via neural sync.",
                icon="Database",
                category="PRODUCTIVITY",
                price_xp=1500,
                tags=["INFRA", "SECURITY"],
                install_count=450,
                developer_id=users[2].id
            ),
        ]
        db.add_all(tools)

        # 4. Seed Pulse Feed
        posts = [
            models.Post(id=str(uuid.uuid4()), user_id=users[0].id, content="Just initiated a high-intensity 6-hour code block for the Neural Link API. Focus stability at 99%.", ignites=1250, echoes=42),
            models.Post(id=str(uuid.uuid4()), user_id=users[1].id, content="Execution streak verified. 12 days of 18-hour cycles. Antigravity OS is the only way to play the game.", ignites=850, echoes=12),
            models.Post(id=str(uuid.uuid4()), user_id=users[2].id, content="New 'Neural Scan' module deployed to the Nexus. Check out the telemetry upgrades.", ignites=4200, echoes=89),
        ]
        db.add_all(posts)

        # 5. Seed Telemetry
        for i in range(24):
            telemetry = models.Telemetry(
                timestamp=datetime.utcnow() - timedelta(hours=24-i),
                neural_load=30.0 + (i * 2),
                focus_stability=85.0 + (i % 5),
                api_throughput=800.0 + (i * 10),
                core_load=15.0 + (i % 8)
            )
            db.add(telemetry)

        db.commit()
        print("Aether Data Seed Successful.")

    except Exception as e:
        print(f"Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_aether_data()
