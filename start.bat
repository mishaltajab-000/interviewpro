@echo off
rem Is file par double click karein: website khud chal jayegi
cd /d "%~dp0"
set WORKERS=http://localhost:4001,http://localhost:4002
start "Worker 1" /d server cmd /k "set PORT=4001&& node --env-file=.env worker.js"
start "Worker 2" /d server cmd /k "set PORT=4002&& node --env-file=.env worker.js"
start "Server" /d server cmd /k "node --env-file=.env index.js"
start "Website" /d client cmd /k "npm run dev -- --open"
