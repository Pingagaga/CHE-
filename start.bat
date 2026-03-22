@echo off
echo Starting Personal Food Map...

REM Start backend
start cmd /k "cd backend && python main.py"

REM Start frontend
start cmd /k "cd frontend && npm start"

echo Services started. Backend on http://localhost:8000, Frontend on http://localhost:3000