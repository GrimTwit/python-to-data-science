@echo off
rem Opens the Python course as a web app. Only this computer can reach it.
cd /d "%~dp0"
where python >nul 2>nul || (echo Python was not found. Install it from https://www.python.org/downloads/ & pause & exit /b 1)
start "Python course - close this window to stop" /min python -m http.server 8770 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
start "" msedge "http://127.0.0.1:8770/"
