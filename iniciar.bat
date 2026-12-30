@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Motion Effects - Instalador e Inicializador

call :refreshpath
call :required git Git.Git "Git (codigo-fonte)"
if errorlevel 1 goto erro
call :required bun Bun.Bun "Bun (dependencias e editor)"
if errorlevel 1 goto erro

echo.
echo Verificando Docker Desktop (opcional para o editor, recomendado para banco e Redis)...
where docker >nul 2>&1
if not errorlevel 1 (
  docker info >nul 2>&1
  if not errorlevel 1 goto docker_ready
  echo Docker esta instalado, mas o servico nao esta ativo.
  choice /c SN /m "Deseja abrir o Docker Desktop agora"
  if errorlevel 2 goto sem_docker
  start "" "%ProgramFiles%\Docker\Docker\Docker Desktop.exe"
  echo Aguarde o Docker Desktop iniciar completamente.
  pause
  docker info >nul 2>&1
  if not errorlevel 1 goto docker_ready
  echo Docker ainda nao esta disponivel.
  goto sem_docker
)
echo Docker Desktop nao foi encontrado.
choice /c SN /m "Deseja baixar e instalar o Docker Desktop pelo winget"
if errorlevel 2 goto sem_docker
call :install Docker.DockerDesktop
if errorlevel 1 (
  echo A instalacao do Docker nao foi concluida.
  goto sem_docker
)
echo Inicie o Docker Desktop e aguarde o servico ficar pronto.
pause
call :refreshpath
docker info >nul 2>&1
if errorlevel 1 goto sem_docker

:docker_ready
echo Docker disponivel.
set "USE_DOCKER=1"
goto iniciar

:sem_docker
set "USE_DOCKER=0"
echo O editor sera iniciado sem os servicos de banco e Redis.

:iniciar
if not exist "opencut-classic\.git" (
  echo Baixando o OpenCut Classic...
  git clone https://github.com/OpenCut-app/opencut-classic.git
  if errorlevel 1 goto erro
)
echo Aplicando o Motion Zoom...
bun apply-motion.mjs opencut-classic
if errorlevel 1 goto erro
cd /d "%~dp0opencut-classic"
if not exist "apps\web\.env.local" (
  copy "apps\web\.env.example" "apps\web\.env.local"
  if errorlevel 1 goto erro
)
if "%USE_DOCKER%"=="1" (
  docker compose up -d db redis serverless-redis-http
  if errorlevel 1 goto erro
)
echo Instalando as dependencias do OpenCut...
call bun install
if errorlevel 1 goto erro
echo.
echo Abrindo o editor em http://localhost:3000
start "" http://localhost:3000
call bun dev:web
pause
exit /b

:required
where %~1 >nul 2>&1
if not errorlevel 1 exit /b 0
echo.
echo Dependencia obrigatoria nao encontrada: %~3
choice /c SN /m "Deseja baixar e instalar %~3 pelo winget"
if errorlevel 2 exit /b 1
call :install %~2
if errorlevel 1 exit /b 1
call :refreshpath
where %~1 >nul 2>&1
if errorlevel 1 (
  echo A ferramenta ainda nao foi localizada. Feche e execute este arquivo novamente.
  exit /b 1
)
exit /b 0

:install
where winget >nul 2>&1
if errorlevel 1 (
  echo O winget nao esta disponivel. Instale o App Installer da Microsoft.
  exit /b 1
)
echo Instalando %~1...
winget install --id %~1 --exact --silent --accept-source-agreements --accept-package-agreements
if errorlevel 1 (
  echo O winget nao conseguiu instalar %~1.
  exit /b 1
)
exit /b 0

:refreshpath
for /f "delims=" %%P in ('powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')"') do set "PATH=%%P"
exit /b 0

:erro
echo.
echo O Motion Effects nao foi iniciado. Verifique a mensagem acima.
pause
exit /b 1
