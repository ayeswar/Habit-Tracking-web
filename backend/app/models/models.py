from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Float, Table, JSON, Enum as SQLEnum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from ..core.database import Base
import enum

class AgentTier(enum.Enum):
    FREE = "FREE"
    PRO_TIER = "PRO_TIER"
    DEV_TIER = "DEV_TIER"
    DEV_ELITE = "DEV_ELITE"

# Many-to-Many table for User-Tool subscriptions
user_tools = Table(
    "user_tools",
    Base.metadata,
    Column("user_id", String, ForeignKey("users.id"), primary_key=True),
    Column("tool_id", String, ForeignKey("marketplace_tools.id"), primary_key=True),
    Column("installed_at", DateTime(timezone=True), server_default=func.now()),
)

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    rank = Column(String, default="SOLDIER_INITIATE")
    focus_rank = Column(String, default="BRONZE")
    streak = Column(Integer, default=0)
    xp = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    is_active = Column(Boolean, default=True)

    missions = relationship("Mission", back_populates="owner")
    posts = relationship("Post", back_populates="author")
    installed_tools = relationship("MarketplaceTool", secondary=user_tools, back_populates="subscribers")

class Mission(Base):
    __tablename__ = "missions"

    id = Column(String, primary_key=True, index=True)
    title = Column(String)
    objective = Column(String)
    status = Column(String, default="INITIALIZING")
    target_duration = Column(Integer)
    focus_score = Column(Float, default=0.0)
    start_time = Column(DateTime(timezone=True), nullable=True)
    end_time = Column(DateTime(timezone=True), nullable=True)
    user_id = Column(String, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    owner = relationship("User", back_populates="missions")
    tasks = relationship("Task", back_populates="mission")

class Task(Base):
    __tablename__ = "tasks"

    id = Column(String, primary_key=True, index=True)
    title = Column(String)
    status = Column(String, default="PENDING")
    priority = Column(Integer, default=1)
    mission_id = Column(String, ForeignKey("missions.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    mission = relationship("Mission", back_populates="tasks")

class MarketplaceTool(Base):
    __tablename__ = "marketplace_tools"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String)
    icon = Column(String)
    category = Column(String, index=True)
    tier = Column(SQLEnum(AgentTier), default=AgentTier.FREE)
    price_xp = Column(Integer, default=0)
    tags = Column(JSON)
    is_verified = Column(Boolean, default=True)
    install_count = Column(Integer, default=0)
    rating = Column(Float, default=5.0)
    developer_id = Column(String, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    subscribers = relationship("User", secondary=user_tools, back_populates="installed_tools")

class Post(Base):
    __tablename__ = "posts"

    id = Column(String, primary_key=True, index=True)
    content = Column(String)
    ignites = Column(Integer, default=0)
    echoes = Column(Integer, default=0)
    user_id = Column(String, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    author = relationship("User", back_populates="posts")
    comments = relationship("Comment", back_populates="post")

class Comment(Base):
    __tablename__ = "comments"

    id = Column(String, primary_key=True, index=True)
    content = Column(String)
    post_id = Column(String, ForeignKey("posts.id"))
    user_id = Column(String, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    post = relationship("Post", back_populates="comments")

class Telemetry(Base):
    __tablename__ = "telemetry"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    neural_load = Column(Float)
    focus_stability = Column(Float)
    api_throughput = Column(Float)
    core_load = Column(Float)
