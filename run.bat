@echo off
title Aura Health - Disease Prediction System
echo ========================================================
echo   AURA HEALTH - DISEASE PREDICTION & CLINICAL AI SYSTEM
echo ========================================================
echo.

where py >nul 2>nul
if %errorlevel% equ 0 (
    set PY_CMD=py
) else (
    set PY_CMD=python
)

echo [1/2] Checking Machine Learning Models...
%PY_CMD% ml_engine\train_all.py

echo.
echo [2/2] Launching Web Server on http://127.0.0.1:5000 ...
echo Press Ctrl+C in this window to stop the server.
echo.
%PY_CMD% app.py
pause
