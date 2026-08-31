"""
System monitoring utilities
"""

import psutil
import time
from datetime import datetime
from app.models import SystemStatus

class SystemMonitor:
    """Monitor system resources and metrics"""
    
    @staticmethod
    def get_system_status() -> SystemStatus:
        """Get current system status"""
        
        # CPU usage
        cpu_usage = psutil.cpu_percent(interval=1)
        
        # Memory usage
        memory = psutil.virtual_memory()
        memory_usage = memory.percent
        memory_available = memory.available / (1024 ** 3)  # Convert to GB
        memory_total = memory.total / (1024 ** 3)  # Convert to GB
        
        # Disk usage
        disk = psutil.disk_usage('/')
        disk_usage = disk.percent
        
        # Process count
        process_count = len(psutil.pids())
        
        # Uptime
        boot_time = psutil.boot_time()
        uptime = time.time() - boot_time
        
        return SystemStatus(
            cpu_usage=cpu_usage,
            memory_usage=memory_usage,
            memory_available=memory_available,
            memory_total=memory_total,
            disk_usage=disk_usage,
            process_count=process_count,
            uptime=uptime,
            timestamp=datetime.utcnow()
        )
    
    @staticmethod
    def get_process_info(process_id: int = None) -> dict:
        """Get information about a process"""
        try:
            if process_id:
                p = psutil.Process(process_id)
            else:
                p = psutil.Process()
            
            return {
                "pid": p.pid,
                "name": p.name(),
                "status": p.status(),
                "cpu_percent": p.cpu_percent(interval=0.1),
                "memory_info": p.memory_info().rss / (1024 ** 2),  # MB
                "create_time": datetime.fromtimestamp(p.create_time())
            }
        except psutil.NoSuchProcess:
            return {"error": "Process not found"}
    
    @staticmethod
    def get_disk_partitions() -> list:
        """Get disk partition information"""
        partitions = []
        for partition in psutil.disk_partitions():
            try:
                usage = psutil.disk_usage(partition.mountpoint)
                partitions.append({
                    "device": partition.device,
                    "mountpoint": partition.mountpoint,
                    "fstype": partition.fstype,
                    "total": usage.total / (1024 ** 3),  # GB
                    "used": usage.used / (1024 ** 3),
                    "free": usage.free / (1024 ** 3),
                    "percent": usage.percent
                })
            except PermissionError:
                continue
        return partitions
    
    @staticmethod
    def get_network_stats() -> dict:
        """Get network statistics"""
        net_io = psutil.net_io_counters()
        return {
            "bytes_sent": net_io.bytes_sent,
            "bytes_recv": net_io.bytes_recv,
            "packets_sent": net_io.packets_sent,
            "packets_recv": net_io.packets_recv,
            "errors_in": net_io.errin,
            "errors_out": net_io.errout,
            "dropped_in": net_io.dropin,
            "dropped_out": net_io.dropout
        }
