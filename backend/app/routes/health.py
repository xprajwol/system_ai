"""
Health check endpoints
"""

from fastapi import APIRouter
from datetime import datetime
from app.models import HealthStatus

router = APIRouter()

@router.get("/health", response_model=HealthStatus)
async def health_check():
    """Check API health status"""
    return HealthStatus(
        status="healthy",
        version="1.0.0",
        timestamp=datetime.utcnow(),
        database_connected=True
    )

@router.get("/version")
async def get_version():
    """Get API version"""
    return {"version": "1.0.0", "name": "AI Task Automation API"}
