"""
System monitoring endpoints
"""

from fastapi import APIRouter
from app.models import SystemStatus
from app.services.system import SystemMonitor

router = APIRouter()

@router.get("/system-status", response_model=SystemStatus)
async def get_system_status():
    """Get current system monitoring data"""
    return SystemMonitor.get_system_status()

@router.get("/system/process/{process_id}")
async def get_process(process_id: int):
    """Get information about a specific process"""
    return SystemMonitor.get_process_info(process_id)

@router.get("/system/process")
async def get_current_process():
    """Get information about the current process"""
    return SystemMonitor.get_process_info()

@router.get("/system/disk-partitions")
async def get_disk_partitions():
    """Get disk partition information"""
    return {"partitions": SystemMonitor.get_disk_partitions()}

@router.get("/system/network-stats")
async def get_network_stats():
    """Get network statistics"""
    return SystemMonitor.get_network_stats()

@router.get("/system/metrics")
async def get_metrics():
    """Get comprehensive system metrics"""
    monitor = SystemMonitor()
    return {
        "status": monitor.get_system_status(),
        "partitions": monitor.get_disk_partitions(),
        "network": monitor.get_network_stats()
    }
