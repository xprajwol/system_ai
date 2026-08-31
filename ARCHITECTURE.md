# Architecture & Features Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     WEB BROWSER (http://localhost:3000)          │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │              FRONTEND - Next.js React App                  │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │  Dashboard   │  │  Monitoring  │  │  Task Panel  │    │ │
│  │  │  (page.tsx)  │  │ (Components) │  │ (Components) │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  │                                                             │ │
│  │  ┌────────────────────────────────────┐                  │ │
│  │  │    API Client (lib/api.ts)         │                  │ │
│  │  │  - systemApi                       │                  │ │
│  │  │  - tasksApi                        │                  │ │
│  │  │  - healthApi                       │                  │ │
│  │  └────────────────────────────────────┘                  │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              ↕ (HTTP/JSON)                      │
└─────────────────────────────────────────────────────────────────┘
              │
              │ REST API (http://localhost:8000)
              │
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND - FastAPI Server                      │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   FastAPI Application                       │ │
│  │  (main.py)                                                  │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │   Health     │  │   System     │  │    Tasks     │    │ │
│  │  │   Routes     │  │   Routes     │  │   Routes     │    │ │
│  │  │              │  │              │  │              │    │ │
│  │  │ - /health    │  │ - /status    │  │ - /tasks     │    │ │
│  │  │ - /version   │  │ - /metrics   │  │ - /logs      │    │ │
│  │  │              │  │ - /process   │  │              │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  │                                                             │ │
│  │  ┌────────────────────────────────────┐                  │ │
│  │  │    Services (Business Logic)       │                  │ │
│  │  │  ┌──────────────────────────────┐  │                  │ │
│  │  │  │ SystemMonitor Service        │  │                  │ │
│  │  │  │  - CPU, Memory, Disk Stats   │  │                  │ │
│  │  │  │  - Process Info              │  │                  │ │
│  │  │  │  - Network Stats             │  │                  │ │
│  │  │  └──────────────────────────────┘  │                  │ │
│  │  └────────────────────────────────────┘                  │ │
│  │                                                             │ │
│  │  ┌────────────────────────────────────┐                  │ │
│  │  │      Data Models (Pydantic)        │                  │ │
│  │  │  - Task, TaskCreate, TaskUpdate   │                  │ │
│  │  │  - SystemStatus, SystemMetric     │                  │ │
│  │  │  - TaskLog, HealthStatus          │                  │ │
│  │  └────────────────────────────────────┘                  │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              ↕ (MongoDB Protocol)                │
└─────────────────────────────────────────────────────────────────┘
              │
              │ Network Connection
              │
┌─────────────────────────────────────────────────────────────────┐
│                  DATABASE - MongoDB                              │
│                                                                   │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐  │
│  │  tasks    │  │   logs    │  │  metrics  │  │  config   │  │
│  │ Collection│  │Collection │  │Collection │  │Collection │  │
│  └───────────┘  └───────────┘  └───────────┘  └───────────┘  │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Key Features

### 1. System Monitoring
- **Real-time CPU Usage**: CPU load percentage with visual indicator
- **Memory Monitoring**: RAM usage, available memory, total memory
- **Disk Usage**: Storage usage percentage and partitions
- **Process Tracking**: Running process count and system uptime
- **Network Statistics**: Bytes sent/received, packet info
- **Performance Metrics**: Comprehensive system analysis

### 2. Task Automation
- **Task Creation**: Create automated tasks with custom configuration
- **Task Types**:
  - `file_operation` - File system operations
  - `system_command` - Execute system commands
  - `data_processing` - Process data pipelines
  - `scheduled_job` - Scheduled automation
  - `monitoring` - System monitoring tasks

- **Scheduling**: Cron expression support for recurring tasks
- **Execution Logs**: Track task execution history
- **Manual Execution**: Run tasks on-demand
- **Task Management**: Enable/disable, update, delete tasks

### 3. Data Processing
- **Log Storage**: All task executions logged with timestamps
- **Metrics History**: Store system metrics over time
- **Data Retrieval**: Query and filter execution logs
- **Performance Analytics**: Track task execution times

### 4. REST API
- **30+ Endpoints** for system monitoring, task management, and logging
- **Interactive Documentation**: Swagger UI at `/docs`
- **ReDoc Alternative**: Full API reference at `/redoc`
- **Type Validation**: Pydantic models for request/response validation
- **CORS Support**: Cross-origin resource sharing enabled

## Technology Stack

### Backend
| Component | Technology | Purpose |
|-----------|-----------|---------|
| Framework | FastAPI | Modern, fast async web framework |
| Server | Uvicorn | ASGI server for FastAPI |
| Database | MongoDB | NoSQL document database |
| ORM/ODM | Motor | Async MongoDB driver |
| System Monitoring | psutil | System and process utilities |
| Task Scheduling | APScheduler | Job scheduling library |
| API Validation | Pydantic | Data validation and serialization |

### Frontend
| Component | Technology | Purpose |
|-----------|-----------|---------|
| Framework | Next.js 14 | React framework with built-in SSR/SSG |
| UI Framework | React 19 | User interface library |
| Styling | Tailwind CSS | Utility-first CSS framework |
| HTTP Client | Axios | Promise-based HTTP client |
| Charting | Chart.js | JavaScript charting library |
| Type Safety | TypeScript | Typed JavaScript superset |

### Infrastructure
| Component | Technology | Purpose |
|-----------|-----------|---------|
| Database | MongoDB | Document-based NoSQL database |
| APIs | REST | HTTP-based API architecture |
| Protocol | HTTP/HTTPS | Communication protocol |

## Data Flow

### System Monitoring Flow
```
Frontend Dashboard
    ↓
API Call: GET /api/system-status
    ↓
FastAPI Route Handler
    ↓
SystemMonitor Service
    ↓
psutil System Calls
    ↓
System OS
    ↓
Returns: SystemStatus JSON
    ↓
Frontend Updates UI (Charts & Gauges)
```

### Task Execution Flow
```
User Creates Task
    ↓
POST /api/tasks
    ↓
Task Stored in MongoDB
    ↓
User Executes Task
    ↓
POST /api/tasks/{id}/execute
    ↓
Task Handler Processes Request
    ↓
Execution Log Created
    ↓
Results Stored in MongoDB
    ↓
Response Returns to Frontend
    ↓
Logs Displayed in UI
```

## Database Schema

### Tasks Collection
```json
{
  "_id": ObjectId,
  "name": "String",
  "description": "String",
  "type": "String (file_operation|system_command|...)",
  "schedule": "String (cron format)",
  "enabled": Boolean,
  "config": { "custom": "configuration" },
  "created_at": Timestamp,
  "updated_at": Timestamp
}
```

### Logs Collection
```json
{
  "_id": ObjectId,
  "task_id": ObjectId,
  "status": "String (success|failed|running)",
  "output": "String",
  "error": "String",
  "execution_time": Number,
  "timestamp": Timestamp
}
```

### Metrics Collection
```json
{
  "_id": ObjectId,
  "cpu_usage": Number,
  "memory_usage": Number,
  "disk_usage": Number,
  "process_count": Number,
  "timestamp": Timestamp
}
```

## API Endpoint Categories

### Health & Status
- Check API availability and version

### System Monitoring
- CPU, Memory, Disk usage
- Process information
- Network statistics
- Disk partitions

### Task Management
- CRUD operations on tasks
- Task execution
- Task logging
- Execution history

## Security Considerations

### Current Implementation
- CORS enabled for localhost (configurable)
- Request validation via Pydantic
- No authentication required (development mode)

### Production Recommendations
1. **Authentication**: Add JWT or OAuth2
2. **Authorization**: Role-based access control
3. **HTTPS**: Enable SSL/TLS
4. **Rate Limiting**: Add request throttling
5. **Input Validation**: Enhance Pydantic models
6. **Database Security**: Use MongoDB authentication
7. **Environment Variables**: Store secrets in secure vaults

## Performance Considerations

### Backend Optimization
- Async/await for non-blocking operations
- Connection pooling for MongoDB
- Efficient psutil system calls
- Response caching (future enhancement)

### Frontend Optimization
- Next.js automatic code splitting
- Tailwind CSS purging
- Image optimization
- Component lazy loading (future)

### Monitoring
- Add request logging
- Track API response times
- Monitor database query performance
- System resource monitoring

## Scalability Path

### Current Architecture
- Single backend server
- Single MongoDB instance
- Frontend static assets

### Future Enhancements
1. **Horizontal Scaling**
   - Load balancer (Nginx/HAProxy)
   - Multiple backend instances
   - MongoDB replica set

2. **Caching Layer**
   - Redis for session management
   - Cache frequent API responses

3. **Message Queue**
   - RabbitMQ/Celery for background tasks
   - Async task processing

4. **Database Optimization**
   - Database indexing
   - Sharding for large datasets
   - Archiving old logs

## Development Workflow

### Adding New Features
1. Create models in `backend/app/models.py`
2. Implement service logic in `backend/app/services/`
3. Add routes in `backend/app/routes/`
4. Update frontend API client in `frontend/src/lib/api.ts`
5. Create/update React components
6. Test via Swagger UI at `/docs`

### Code Structure
- Keep routes thin (just HTTP layer)
- Implement business logic in services
- Use models for type validation
- Separate concerns by feature

## Monitoring & Logging

### Current
- Console output from backend
- Browser console for frontend errors
- API response status codes

### Recommended Additions
- Structured logging (JSON format)
- Log aggregation (ELK stack, Splunk)
- Error tracking (Sentry)
- Performance monitoring (New Relic, DataDog)
- Alerts and notifications

## Next Steps for Enhancement

1. **Authentication**: Add user login/logout
2. **Advanced Scheduling**: Implement full APScheduler integration
3. **Task Templates**: Pre-built automation templates
4. **Notifications**: Email/Slack alerts on task completion
5. **Dashboard Customization**: User-configurable widgets
6. **Advanced Analytics**: Historical trends and predictions
7. **Multi-user Support**: User management and permissions
8. **Plugin System**: Extensible task handlers

---

For detailed setup instructions, see [QUICKSTART.md](QUICKSTART.md)
For project overview, see [README.md](README.md)
