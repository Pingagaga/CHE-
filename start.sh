#!/bin/bash

echo "Starting Personal Food Map..."

# Start backend in background
cd backend
python main.py &
BACKEND_PID=$!

# Start frontend in background
cd ../frontend
npm start &
FRONTEND_PID=$!

echo "Services started. Backend on http://localhost:8000, Frontend on http://localhost:3000"
echo "Press Ctrl+C to stop all services"

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait