@echo off
title Fourteen
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Fourteen needs Node.js 22 or newer. Install it from https://nodejs.org and start this file again.
  pause
  exit /b 1
)

call npm install --no-audit --no-fund --prefer-offline
if errorlevel 1 (
  echo.
  echo The installation failed. The reason is shown above.
  pause
  exit /b 1
)

echo.
echo Fourteen opens in your browser. Close this window to stop it.
call npm run dev -- --open
pause
