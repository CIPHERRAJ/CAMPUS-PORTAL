@echo off
echo Starting CRMS Application...

echo Starting Backend...
start cmd /k "cd backend && npm run dev"

echo Starting Frontend...
start cmd /k "cd frontend && npm run dev"

echo.
echo ==========================================
echo CRMS is starting up!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo ==========================================
pause