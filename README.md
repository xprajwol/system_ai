# AI Task Automation & Monitoring System

A full-stack application for automating laptop tasks and monitoring system operations with a web UI interface and data processing capabilities.

## Project Structure

```
├── backend/          # Python FastAPI backend for AI agent and task automation
├── frontend/         # Next.js React frontend for web UI
└── README.md
```

## Tech Stack

### Backend
- **Python 3.9+**
- **FastAPI** - Modern async web framework
- **MongoDB** - NoSQL database for data storage
- **APScheduler** - Task scheduling and automation
- **psutil** - System monitoring and metrics

### Frontend
- **Next.js 14+** - React framework with TypeScript
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API communication
- **Chart.js** - Data visualization

## Features

- 🤖 AI-powered task automation
- 📊 System monitoring and operational metrics
- 🎨 Modern web UI dashboard
- 📈 Real-time data processing and visualization
- 🗄️ MongoDB integration for data persistence
- ⚡ RESTful API with FastAPI

## Getting Started

### Prerequisites
- Python 3.9+
- Node.js 16+
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create `.env` file:
   ```
   MONGODB_URI=mongodb://localhost:27017
   DATABASE_NAME=ai_automation
   ```

5. Run the server:
   ```bash
   python main.py
   ```

   The API will be available at `http://localhost:8000`
   API docs: `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` file:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

   The UI will be available at `http://localhost:3000`

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/system-status` - Get current system monitoring data
- `GET /api/tasks` - List all automation tasks
- `POST /api/tasks` - Create new automation task
- `PUT /api/tasks/{id}` - Update automation task
- `DELETE /api/tasks/{id}` - Delete automation task
- `GET /api/logs` - Get task execution logs
- `POST /api/execute-task/{id}` - Manually execute a task

## Configuration

### System Monitoring
- CPU usage
- Memory usage
- Disk I/O
- Process monitoring
- Network metrics

### Task Types
- File operations
- System commands
- Scheduled jobs
- Event-based triggers
- Data processing pipelines

## Database Schema

### Tasks Collection
```json
{
  "_id": "ObjectId",
  "name": "string",
  "description": "string",
  "type": "string",
  "schedule": "string (cron)",
  "enabled": "boolean",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

### Logs Collection
```json
{
  "_id": "ObjectId",
  "task_id": "ObjectId",
  "status": "success|failed|running",
  "output": "string",
  "error": "string",
  "timestamp": "timestamp"
}
```

### System Metrics Collection
```json
{
  "_id": "ObjectId",
  "cpu_usage": "float",
  "memory_usage": "float",
  "disk_usage": "float",
  "timestamp": "timestamp"
}
```

## Development

### Backend Development
- Modify handlers in `backend/app/handlers/`
- Add new endpoints in `backend/app/routes/`
- Update database models in `backend/app/models/`

### Frontend Development
- Create new pages in `frontend/src/app/`
- Add components in `frontend/src/components/`
- Manage API calls in `frontend/src/lib/api.ts`

## License

MIT
