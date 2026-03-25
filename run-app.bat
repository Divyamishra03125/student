@echo off
echo ===================================================
echo   Student Management System - End-to-End Starter
echo ===================================================
echo.

echo [1/2] Starting Backend Server...
start "Student App Backend" cmd /k "cd /d d:\Downloads\studentReact\backend && mvn spring-boot:run"

echo Waiting for backend to initialize (10 seconds)...
timeout /t 10 /nobreak >nul

echo.
echo [2/2] Starting Frontend...
start "Student App Frontend" cmd /k "cd /d d:\Downloads\studentReact && npm run dev"

echo.
echo ===================================================
echo   System Started!
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:8082
echo ===================================================
echo.
pause
