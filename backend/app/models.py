"""
Data models for the application
"""

from pydantic import BaseModel, Field
from typing import Optional, Any
from datetime import datetime
from enum import Enum

class TaskType(str, Enum):
    """Task types for automation"""
    FILE_OPERATION = "file_operation"
    SYSTEM_COMMAND = "system_command"
    DATA_PROCESSING = "data_processing"
    SCHEDULED_JOB = "scheduled_job"
    MONITORING = "monitoring"

class TaskStatus(str, Enum):
    """Task execution status"""
    SUCCESS = "success"
    FAILED = "failed"
    RUNNING = "running"
    PENDING = "pending"

class TaskCreate(BaseModel):
    """Model for creating a new task"""
    name: str
    description: Optional[str] = None
    type: TaskType
    schedule: Optional[str] = None  # Cron format
    enabled: bool = True
    config: Optional[dict] = None

class TaskUpdate(BaseModel):
    """Model for updating a task"""
    name: Optional[str] = None
    description: Optional[str] = None
    enabled: Optional[bool] = None
    schedule: Optional[str] = None
    config: Optional[dict] = None

class Task(BaseModel):
    """Task model"""
    id: str = Field(alias="_id")
    name: str
    description: Optional[str] = None
    type: TaskType
    schedule: Optional[str] = None
    enabled: bool = True
    config: Optional[dict] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        populate_by_name = True

class TaskLog(BaseModel):
    """Task execution log"""
    id: str = Field(alias="_id")
    task_id: str
    status: TaskStatus
    output: Optional[str] = None
    error: Optional[str] = None
    execution_time: float  # seconds
    timestamp: datetime

    class Config:
        populate_by_name = True

class SystemMetric(BaseModel):
    """System monitoring metric"""
    id: str = Field(alias="_id")
    cpu_usage: float
    memory_usage: float
    disk_usage: float
    process_count: int
    timestamp: datetime

    class Config:
        populate_by_name = True

class SystemStatus(BaseModel):
    """Current system status"""
    cpu_usage: float
    memory_usage: float
    memory_available: float
    memory_total: float
    disk_usage: float
    process_count: int
    uptime: float
    timestamp: datetime

class HealthStatus(BaseModel):
    """API health status"""
    status: str
    version: str
    timestamp: datetime
    database_connected: bool
