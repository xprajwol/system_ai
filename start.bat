@echo off
REM Start both backend and frontend servers

echo Starting AI Task Automation System...
echo.

REM Start backend
echo Starting Backend (Python FastAPI)...
cd backend

REM Check if virtual environment exists
if not exist "venv" (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
pip install -q -r requirements.txt

REM Create .env file if it doesn't exist
if not exist ".env" (
    copy .env.example .env
)

REM Start the server in background
start "Backend" cmd /k "cd /d %~dp0backend && python -m uvicorn main:app --host 0.0.0.0 --port 8000"
echo Backend started
echo.

REM Start frontend
echo Starting Frontend (Next.js React)...
cd ..\frontend

REM Create .env.local if it doesn't exist
if not exist ".env.local" (
    copy .env.local.example .env.local
)

REM Install dependencies if needed
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

REM Start the development server
start "Frontend" cmd /k npm run dev

echo.
echo ========================================
echo Start by opening your browser to:
echo ========================================
echo.
echo Dashboard:  http://localhost:3000
echo API:        http://localhost:8000
echo API Docs:   http://localhost:8000/docs
echo.
echo Close the command windows to stop the servers.
echo.

pause
