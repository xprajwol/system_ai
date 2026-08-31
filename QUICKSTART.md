# Quick Start Guide

## Overview

This is a full-stack AI Task Automation & Monitoring System with:
- **Backend**: Python FastAPI for AI agent and task automation
- **Frontend**: React + Next.js for web UI
- **Database**: MongoDB for data persistence
- **Features**: System monitoring, task automation, data processing

## Prerequisites

Before starting, make sure you have:
- **Python 3.9+** - [Download](https://www.python.org/downloads/)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## Quick Setup (Windows)

### Option 1: Automated Setup (Recommended)

Simply double-click `start.bat`:

```bash
start.bat
```

This will:
1. Create Python virtual environment
2. Install Python dependencies
3. Install Node.js dependencies
4. Start both backend and frontend

### Option 2: Manual Setup

#### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env

# Start backend server
python main.py
```

Backend will be available at: `http://localhost:8000`

#### Frontend Setup (in another terminal)

```bash
# Navigate to frontend directory
cd frontend

# Create .env.local file
copy .env.local.example .env.local

# Install dependencies
npm install

# Start frontend dev server
npm run dev
```

Frontend will be available at: `http://localhost:3000`

## Quick Setup (macOS/Linux)

```bash
# Make the script executable
chmod +x start.sh

# Run the startup script
./start.sh
```

Or follow manual steps:

#### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python main.py
```

#### Frontend (new terminal)
```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

## Configuration

### Backend Environment Variables (.env)

```env
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=ai_automation
API_HOST=0.0.0.0
API_PORT=8000
API_DEBUG=True
TIMEZONE=UTC
```

### Frontend Environment Variables (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Accessing the Application

Once both servers are running:

### Dashboard
- **URL**: http://localhost:3000
- **Features**:
  - Real-time system monitoring (CPU, Memory, Disk)
  - Task list and status
  - System metrics and uptime

### API
- **Base URL**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Health & Status
- `GET /api/health` - Health check
- `GET /api/version` - API version

### System Monitoring
- `GET /api/system-status` - Current system metrics
- `GET /api/system/metrics` - Comprehensive metrics
- `GET /api/system/disk-partitions` - Disk info
- `GET /api/system/network-stats` - Network stats

### Task Management
- `GET /api/tasks` - List all tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get specific task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `POST /api/tasks/{id}/execute` - Execute task manually
- `GET /api/tasks/{id}/logs` - Get task logs

### Logs
- `GET /api/logs` - Get all execution logs

## Creating Your First Task

### Via API (cURL)

```bash
curl -X POST http://localhost:8000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My First Task",
    "description": "A test automation task",
    "type": "system_command",
    "enabled": true,
    "schedule": "0 * * * *"
  }'
```

### Via API (Python)

```python
import requests

response = requests.post(
    "http://localhost:8000/api/tasks",
    json={
        "name": "My First Task",
        "description": "A test automation task",
        "type": "system_command",
        "enabled": True,
        "schedule": "0 * * * *"  # Every hour
    }
)
print(response.json())
```

## MongoDB Setup

### Local MongoDB

```bash
# macOS (using Homebrew)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Windows (using MSI installer)
# Download and run the MongoDB installer, then:
net start MongoDB

# Linux (Ubuntu/Debian)
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

### MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `.env` with your connection string:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
DATABASE_NAME=ai_automation
```

## Troubleshooting

### Backend won't start
- Ensure MongoDB is running: `mongosh` or `mongo`
- Check that port 8000 is not in use
- Verify Python dependencies: `pip install -r requirements.txt`

### Frontend won't start
- Delete `node_modules` folder and reinstall: `npm install`
- Clear Next.js cache: `rm -rf .next`
- Check Node.js version: `node -v` (should be 16+)

### Cannot connect to API from frontend
- Ensure backend is running on http://localhost:8000
- Check CORS settings in backend (`main.py`)
- Verify `.env.local` has correct `NEXT_PUBLIC_API_URL`

### Database connection errors
- Ensure MongoDB is running
- Check connection string in `.env`
- For MongoDB Atlas, add your IP to whitelist
- Test connection: `mongosh "mongodb://localhost:27017"`

## Production Deployment

### Backend (Uvicorn + Gunicorn)

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

### Frontend (Next.js Build)

```bash
npm run build
npm start
```

### Database (Production MongoDB)
Use MongoDB Atlas for managed hosting or deploy MongoDB server

## Project Structure

```
web-site/
├── backend/
│   ├── app/
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # Business logic
│   │   ├── models.py        # Data models
│   │   ├── database.py      # DB connection
│   │   └── __init__.py
│   ├── main.py              # FastAPI app
│   ├── requirements.txt      # Python dependencies
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── app/            # Next.js pages
│   │   ├── lib/            # Utilities (API client)
│   │   └── components/     # React components
│   ├── package.json
│   └── .env.local.example
├── README.md
├── QUICKSTART.md
├── start.bat               # Windows startup
├── start.sh                # Unix startup
└── .gitignore
```

## Next Steps

1. **Explore the API**: Visit http://localhost:8000/docs
2. **Create tasks**: Use the API to create automation tasks
3. **Monitor system**: Check the dashboard for real-time metrics
4. **Customize**: Modify code in `backend/app` and `frontend/src`

## Support

For issues, check:
- Backend logs in console
- Frontend browser console (F12)
- MongoDB connection status
- API documentation at http://localhost:8000/docs

Happy automating! 🚀
