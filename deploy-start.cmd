@echo off
cd /d "%~dp0"
npm.cmd run start > deploy-server.out.log 2> deploy-server.err.log
