# ============================================================
#  Smart City Hub - Full Stack Startup Script
#  Run this from the project root in PowerShell as Admin
# ============================================================

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   SMART CITY HUB - Starting All Services" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# ----------------------------------------------------------
# STEP 1: Ensure Docker Desktop is running
# ----------------------------------------------------------
Write-Host "[1/4] Checking Docker Desktop..." -ForegroundColor Yellow
$dockerRunning = $false
try {
    docker info 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) { $dockerRunning = $true }
} catch {}

if (-not $dockerRunning) {
    Write-Host "     Docker Desktop is not running. Starting it now..." -ForegroundColor Red
    Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    Write-Host "     Waiting 30 seconds for Docker to initialise..." -ForegroundColor Yellow
    Start-Sleep -Seconds 30

    $retries = 0
    while ($retries -lt 10) {
        try {
            docker info 2>&1 | Out-Null
            if ($LASTEXITCODE -eq 0) { $dockerRunning = $true; break }
        } catch {}
        Write-Host "     Still waiting for Docker... ($retries/10)" -ForegroundColor Yellow
        Start-Sleep -Seconds 5
        $retries++
    }
}

if ($dockerRunning) {
    Write-Host "     Docker is running." -ForegroundColor Green
} else {
    Write-Host "     WARNING: Docker could not be started. Postgres will not be available." -ForegroundColor Red
    Write-Host "     Please start Docker Desktop manually and re-run this script." -ForegroundColor Red
}

# ----------------------------------------------------------
# STEP 2: Start PostgreSQL via Docker Compose (DB only)
# ----------------------------------------------------------
Write-Host ""
Write-Host "[2/4] Starting PostgreSQL database..." -ForegroundColor Yellow

if ($dockerRunning) {
    docker compose up -d db 2>&1 | Tee-Object -Variable dbOutput
    Write-Host "     Waiting 10 seconds for Postgres to initialise..." -ForegroundColor Yellow
    Start-Sleep -Seconds 10

    $pgStatus = docker ps --filter "name=smartcity-db" --format "{{.Status}}" 2>&1
    if ($pgStatus -match "Up") {
        Write-Host "     PostgreSQL is UP at localhost:5432" -ForegroundColor Green
    } else {
        Write-Host "     WARNING: PostgreSQL may not have started. Check: docker ps" -ForegroundColor Red
    }
} else {
    Write-Host "     Skipping (Docker not available)" -ForegroundColor Red
}

# ----------------------------------------------------------
# STEP 3: Start Spring Boot Backend
# ----------------------------------------------------------
Write-Host ""
Write-Host "[3/4] Starting Spring Boot Backend (port 8080)..." -ForegroundColor Yellow

$jarPath = "$projectRoot\backend\target\hub-backend-0.0.1-SNAPSHOT.jar"
if (-not (Test-Path $jarPath)) {
    Write-Host "     JAR not found. Building now with Maven..." -ForegroundColor Yellow
    & "C:\maven\apache-maven-3.9.6\bin\mvn.cmd" -f "$projectRoot\backend\pom.xml" clean package -DskipTests
}

if (Test-Path $jarPath) {
    $backendProcess = Start-Process -FilePath "java" `
        -ArgumentList "-jar", $jarPath, `
            "--spring.datasource.url=jdbc:postgresql://localhost:5432/smartcity", `
            "--spring.datasource.username=postgres", `
            "--spring.datasource.password=password" `
        -WorkingDirectory "$projectRoot\backend" `
        -PassThru -WindowStyle Normal
    Write-Host "     Backend started (PID $($backendProcess.Id))" -ForegroundColor Green
    Write-Host "     URL: http://localhost:8080" -ForegroundColor Cyan
} else {
    Write-Host "     ERROR: JAR not found and build failed." -ForegroundColor Red
}

# ----------------------------------------------------------
# STEP 4: Start Frontend (Vite Dev Server)
# ----------------------------------------------------------
Write-Host ""
Write-Host "[4/4] Starting React Frontend (Vite on port 5173)..." -ForegroundColor Yellow

if (-not (Test-Path "$projectRoot\frontend\node_modules\vite")) {
    Write-Host "     node_modules missing. Running npm install..." -ForegroundColor Yellow
    Push-Location "$projectRoot\frontend"
    npm install
    Pop-Location
}

$frontendProcess = Start-Process -FilePath "cmd.exe" `
    -ArgumentList "/c", "npm run dev" `
    -WorkingDirectory "$projectRoot\frontend" `
    -PassThru -WindowStyle Normal
Write-Host "     Frontend started (PID $($frontendProcess.Id))" -ForegroundColor Green
Write-Host "     URL: http://localhost:5173" -ForegroundColor Cyan

# ----------------------------------------------------------
# Summary
# ----------------------------------------------------------
Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   ALL SERVICES STARTED!" -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Frontend   : http://localhost:5173" -ForegroundColor White
Write-Host "  Backend    : http://localhost:8080" -ForegroundColor White
Write-Host "  Database   : localhost:5432  (smartcity / postgres / password)" -ForegroundColor White
Write-Host ""
Write-Host "  To STOP everything:" -ForegroundColor Yellow
$stopCmd = "Stop-Process -Id "
if ($backendProcess) { $stopCmd += "$($backendProcess.Id)," }
if ($frontendProcess) { $stopCmd += "$($frontendProcess.Id)" }
$stopCmd = $stopCmd.TrimEnd(',')
Write-Host "    $stopCmd" -ForegroundColor Yellow
Write-Host "    docker compose down" -ForegroundColor Yellow
Write-Host ""
Write-Host "  Press any key to exit this script (services keep running)." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
