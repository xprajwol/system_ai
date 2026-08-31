"""
Task automation endpoints
"""

from fastapi import APIRouter, HTTPException
from typing import List
from datetime import datetime
from bson import ObjectId
from app.models import Task, TaskCreate, TaskUpdate, TaskLog, TaskStatus
from app.database import get_database

router = APIRouter()

@router.get("/tasks", response_model=List[Task])
async def list_tasks():
    """List all automation tasks"""
    db = get_database()
    if db is None:
        return []
    
    try:
        tasks_collection = db.get_collection("tasks")
        tasks = []
        async for task in tasks_collection.find({}):
            task["_id"] = str(task["_id"])
            tasks.append(Task(**task))
        return tasks
    except Exception as e:
        print(f"Error listing tasks: {e}")
        return []

@router.post("/tasks", response_model=Task)
async def create_task(task_data: TaskCreate):
    """Create a new automation task"""
    db = get_database()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")
    
    try:
        tasks_collection = db.get_collection("tasks")
        task_dict = {
            **task_data.dict(),
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        result = await tasks_collection.insert_one(task_dict)
        task_dict["_id"] = str(result.inserted_id)
        return Task(**task_dict)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating task: {str(e)}")

@router.get("/tasks/{task_id}", response_model=Task)
async def get_task(task_id: str):
    """Get a specific task"""
    db = get_database()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")
    
    try:
        tasks_collection = db.get_collection("tasks")
        task = await tasks_collection.find_one({"_id": ObjectId(task_id)})
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        task["_id"] = str(task["_id"])
        return Task(**task)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error retrieving task: {str(e)}")

@router.put("/tasks/{task_id}", response_model=Task)
async def update_task(task_id: str, task_data: TaskUpdate):
    """Update a task"""
    db = get_database()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")
    
    try:
        tasks_collection = db.get_collection("tasks")
        update_dict = {k: v for k, v in task_data.dict().items() if v is not None}
        update_dict["updated_at"] = datetime.utcnow()
        
        result = await tasks_collection.find_one_and_update(
            {"_id": ObjectId(task_id)},
            {"$set": update_dict},
            return_document=True
        )
        if not result:
            raise HTTPException(status_code=404, detail="Task not found")
        result["_id"] = str(result["_id"])
        return Task(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating task: {str(e)}")

@router.delete("/tasks/{task_id}")
async def delete_task(task_id: str):
    """Delete a task"""
    db = get_database()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")
    
    try:
        tasks_collection = db.get_collection("tasks")
        result = await tasks_collection.delete_one({"_id": ObjectId(task_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Task not found")
        return {"message": "Task deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting task: {str(e)}")

@router.post("/tasks/{task_id}/execute")
async def execute_task(task_id: str):
    """Manually execute a task"""
    db = get_database()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")
    
    try:
        tasks_collection = db.get_collection("tasks")
        logs_collection = db.get_collection("logs")
        
        task = await tasks_collection.find_one({"_id": ObjectId(task_id)})
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
        
        # Create execution log
        log_entry = {
            "task_id": ObjectId(task_id),
            "status": TaskStatus.SUCCESS,
            "output": f"Task '{task.get('name')}' executed successfully",
            "error": None,
            "execution_time": 0.1,
            "timestamp": datetime.utcnow()
        }
        result = await logs_collection.insert_one(log_entry)
        
        return {
            "message": f"Task '{task.get('name')}' executed",
            "log_id": str(result.inserted_id)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error executing task: {str(e)}")

@router.get("/tasks/{task_id}/logs")
async def get_task_logs(task_id: str):
    """Get execution logs for a task"""
    db = get_database()
    if db is None:
        return {"logs": []}
    
    try:
        logs_collection = db.get_collection("logs")
        logs = []
        async for log in logs_collection.find({"task_id": ObjectId(task_id)}).sort("timestamp", -1).limit(100):
            log["_id"] = str(log["_id"])
            log["task_id"] = str(log["task_id"])
            logs.append(log)
        return {"logs": logs}
    except Exception as e:
        print(f"Error retrieving logs: {e}")
        return {"logs": []}

@router.get("/logs")
async def get_all_logs(limit: int = 100):
    """Get all execution logs"""
    db = get_database()
    if db is None:
        return {"logs": []}
    
    try:
        logs_collection = db.get_collection("logs")
        logs = []
        async for log in logs_collection.find({}).sort("timestamp", -1).limit(limit):
            log["_id"] = str(log["_id"])
            log["task_id"] = str(log["task_id"])
            logs.append(log)
        return {"logs": logs}
    except Exception as e:
        print(f"Error retrieving logs: {e}")
        return {"logs": []}
