@echo off
echo ========================================
echo   Starting Expense Tracker API Server
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    echo.
)

REM Check if .env exists
if not exist ".env" (
    echo WARNING: .env file not found!
    echo Copying from .env.example...
    copy .env.example .env
    echo.
    echo Please edit .env file with your MongoDB URI
    echo.
    pause
)

echo Starting server...
echo.
node server.js

pause
