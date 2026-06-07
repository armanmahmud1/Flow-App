@echo off
echo ========================================
echo Flow App - Local Development Server
echo ========================================
echo.

REM Check if API key is set
findstr /C:"API_KEY=" .env.local | findstr /V "your_google" >nul
if %errorlevel% neq 0 (
    echo ⚠️  WARNING: API_KEY may not be set in .env.local
    echo Please edit .env.local and add your Google AI API key
    echo Get your key from: https://aistudio.google.com/
    echo.
    pause
)

echo Starting Flow App...
echo.
echo Options:
echo [1] Start Frontend Only (No AI)
echo [2] Start Backend API Only
echo [3] Start Both (Full Testing)
echo.
set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Starting frontend on http://localhost:3000
    echo Press Ctrl+C to stop
    python -m http.server 3000
) else if "%choice%"=="2" (
    echo.
    echo Starting API on http://localhost:3001
    echo Press Ctrl+C to stop
    node server.js
) else if "%choice%"=="3" (
    echo.
    echo Starting both servers...
    echo Frontend: http://localhost:3000
    echo API: http://localhost:3001
    echo Press Ctrl+C to stop both
    start "Flow App - Frontend" cmd /c "python -m http.server 3000"
    start "Flow App - API" cmd /c "node server.js"
) else (
    echo Invalid choice
    pause
)