from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

class AgentTier(str, Enum):
    FREE = "FREE"
    PRO_TIER = "PRO_TIER"
    DEV_TIER = "DEV_TIER"
    DEV_ELITE = "DEV_ELITE"

class MissionStatus(str, Enum):
    INITIALIZING = "INITIALIZING"
    ENGAGED = "ENGAGED"
    PAUSED = "PAUSED"
    COMPLETED = "COMPLETED"
    ABORTED = "ABORTED"

# --- User & Identity ---
class UserBase(BaseModel):
    username: str
    email: EmailStr
    rank: str = "SOLDIER_INITIATE"

class UserCreate(UserBase):
    password: str

class UserProfile(UserBase):
    id: str
    streak: int = 0
    xp: int = 0
    focus_rank: str = "BRONZE"
    created_at: datetime

# --- Neural Core & Missions ---
class TaskBase(BaseModel):
    title: str
    priority: int = 1

class TaskCreate(TaskBase):
    pass

class Task(TaskBase):
    id: str
    status: str = "PENDING"
    created_at: datetime

class MissionBase(BaseModel):
    title: str
    objective: str
    target_duration: int  # in seconds

class MissionCreate(MissionBase):
    tasks: List[TaskCreate]

class Mission(MissionBase):
    id: str
    user_id: str
    status: MissionStatus
    focus_score: float = 0.0
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    tasks: List[Task]

# --- AI Agents & Intelligence ---
class AgentPersona(BaseModel):
    id: str
    name: str
    role: str
    description: str
    tier: AgentTier
    capabilities: List[str]
    synergy_score: float = 0.95

class IntelligenceQuery(BaseModel):
    agent_id: str
    prompt: str
    context_id: Optional[str] = None
    parameters: Dict[str, Any] = Field(default_factory=dict)

class IntelligenceResponse(BaseModel):
    response: str
    metadata: Dict[str, Any]
    confidence: float
    processing_time: float

# --- Nexus Marketplace ---
class MarketplaceToolBase(BaseModel):
    title: str
    description: str
    icon: str
    category: str
    tier: AgentTier
    price_xp: int
    tags: List[str]

class MarketplaceTool(MarketplaceToolBase):
    id: str
    developer_id: str
    is_verified: bool = True
    install_count: int = 0
    rating: float = 5.0

# --- Social Pulse ---
class PostBase(BaseModel):
    content: str

class PostCreate(PostBase):
    pass

class Post(PostBase):
    id: str
    user_id: str
    username: str
    user_rank: str
    streak: int
    ignites: int = 0
    echoes: int = 0
    created_at: datetime

class PulseComment(BaseModel):
    id: str
    post_id: str
    user_id: str
    content: str
    created_at: datetime

# --- Telemetry & Analytics ---
class TelemetryDataPoint(BaseModel):
    timestamp: datetime
    neural_load: float
    focus_stability: float
    api_throughput: float

class SystemHealth(BaseModel):
    status: str = "NOMINAL"
    uptime: float
    core_load: float
    memory_usage: float
    active_links: int
    version: str = "6.0.4-AETHER"
