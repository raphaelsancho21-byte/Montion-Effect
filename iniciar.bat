@echo off
setlocal
cd /d "%~dp0"
where git >nul 2>&1 || (echo Instale o Git: https://git-scm.com/download/win & pause & exit /b 1)
where bun >nul 2>&1 || (echo Instale o Bun: https://bun.sh/docs/installation & pause & exit /b 1)
if not exist opencut-classic\.git (
 git clone https://github.com/OpenCut-app/opencut-classic.git
 if errorlevel 1 goto erro
)
bun apply-motion.mjs opencut-classic
if errorlevel 1 goto erro
cd opencut-classic
if not exist apps\web\.env.local copy apps\web\.env.example apps\web\.env.local
where docker >nul 2>&1
if not errorlevel 1 docker compose up -d db redis serverless-redis-http
call bun install
if errorlevel 1 goto erro
start "" http://localhost:3000
call bun dev:web
pause
exit /b
:erro
echo Falha. Verifique as mensagens acima.
pause
exit /b 1
