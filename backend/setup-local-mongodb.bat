@echo off
echo ========================================
echo   Local MongoDB Setup Helper
echo ========================================
echo.

REM Check if MongoDB is installed
where mongod >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [!] MongoDB is not installed!
    echo.
    echo Please download and install MongoDB Community Edition:
    echo https://www.mongodb.com/try/download/community
    echo.
    echo After installation, run this script again.
    pause
    exit /b 1
)

echo [+] MongoDB is installed!
echo.

REM Check if MongoDB service is running
sc query MongoDB | find "RUNNING" >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [+] MongoDB service is already running!
) else (
    echo [*] Starting MongoDB service...
    net start MongoDB >nul 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo [+] MongoDB service started successfully!
    ) else (
        echo [!] Failed to start MongoDB service (need administrator rights)
        echo     Please run as Administrator or start manually:
        echo     net start MongoDB
    )
)
echo.

REM Update .env file
echo [*] Updating .env file for local MongoDB...
echo MONGODB_URI=mongodb://127.0.0.1:27017/expense_tracker > .env
echo PORT=3000 >> .env
echo NODE_ENV=development >> .env
echo.
echo [+] .env file updated!
echo.

REM Test connection
echo [*] Testing MongoDB connection...
echo.
node test-mongodb.js

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. npm start
echo 2. Test: curl http://localhost:3000/api/notes
echo 3. Build your Android app!
echo.
pause
