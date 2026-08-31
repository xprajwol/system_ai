"""
FastAPI backend for AI Task Automation & Monitoring System
"""

import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.database import connect_to_mongo, close_mongo_connection

# Import routers
from app.routes import tasks, system, health

# Load environment variables
load_dotenv()

# Initialize FastAPI app
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("Starting AI Automation System...")
    try:
        await connect_to_mongo()
    except Exception as exc:
        print(f"MongoDB connection failed: {exc}")
    yield
    # Shutdown
    await close_mongo_connection()
    print("Shutting down AI Automation System...")

app = FastAPI(
    title="AI Task Automation API",
    description="API for task automation and system monitoring",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(health.router, prefix="/api", tags=["health"])
app.include_router(system.router, prefix="/api", tags=["system"])
app.include_router(tasks.router, prefix="/api", tags=["tasks"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
