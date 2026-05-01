from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.database import engine, Base
from .models import models
from .api import auth, tasks, blocks, analytics, ai, ws, neural, nexus, pulse
from .services.seeder import seed_aether_data

# Create database tables and seed data
Base.metadata.create_all(bind=engine)
seed_aether_data()

app = FastAPI(
    title="18 Hour War Track System",
    description="High-performance productivity operating system backend.",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(tasks.router, prefix="/tasks", tags=["Missions"])
app.include_router(blocks.router, prefix="/blocks", tags=["War Blocks"])
app.include_router(analytics.router, prefix="/analytics", tags=["Performance"])
app.include_router(ai.router, prefix="/ai", tags=["AI Commander"])
app.include_router(ws.router, tags=["Real-time Sync"])
app.include_router(neural.router, prefix="/neural", tags=["Neural"])
app.include_router(nexus.router, prefix="/nexus", tags=["Nexus"])
app.include_router(pulse.router, prefix="/pulse", tags=["Pulse"])

@app.get("/")
async def root():
    return {"message": "Command Center Online. Tactical status: READY."}

if __name__ == "__main__":
    import uvicorn
    import os
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
