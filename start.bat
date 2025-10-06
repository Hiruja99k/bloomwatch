@echo off
echo 🌱 Starting BloomWatch Application
echo ==================================

echo Starting backend server...
start "BloomWatch Backend" cmd /k "cd backend && python app.py"

echo Waiting for backend to start...
timeout /t 3 /nobreak >nul

echo Starting frontend development server...
start "BloomWatch Frontend" cmd /k "npm run dev"

echo ✅ Both servers are starting...
echo 📍 Frontend: http://localhost:3000
echo 📍 Backend:  http://localhost:5000
echo.
echo Press any key to exit...
pause >nul
