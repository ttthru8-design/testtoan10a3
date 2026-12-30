@echo off
chcp 65001 >nul
title Heliora - phong thu video
node "%~dp0live-poc-server.mjs" --open
pause
