@echo off
setlocal
title strateGC - Host on Wi-Fi
cd /d "%~dp0"
where.exe node.exe >nul 2>nul
if errorlevel 1 (
  echo This game needs Node.js 24 or later.
  echo Install Node from https://nodejs.org and reopen this file.
  pause
  exit /b 1
)
node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) >= 24 ? 0 : 1)"
if errorlevel 1 (
  echo Update Node.js to version 24 or later before starting this game.
  pause
  exit /b 1
)
node.exe server\windows.mjs --lan
if errorlevel 1 pause
endlocal
