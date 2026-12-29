@echo off
setlocal
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm ci
)
echo Starting TaleBean Design Playground on http://127.0.0.1:3180 ...
call npm run dev
