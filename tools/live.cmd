@echo off
chcp 65001 >nul
title Heliora - phong hoc truc tuyen
node "%~dp0live-server.mjs" --open
pause
