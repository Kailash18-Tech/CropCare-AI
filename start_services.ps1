<#
.SYNOPSIS
    Starts CropCare AI backend microservices and the Python FastAPI disease-detection service on Windows 11.
.DESCRIPTION
    Loads environment variables from .env in the repository root, packages/runs Spring Boot services
    using each module's Maven Wrapper (mvnw.cmd), starts the FastAPI AI inference service inside
    BackEnd\disease-ai-service\.venv, and records started process IDs in pids.txt (gitignored).
.PARAMETER SkipBuild
    Skip `mvnw.cmd clean package -DskipTests` and run existing target JARs directly.
.PARAMETER IncludeFrontend
    Also launch the React + Vite frontend dev server (`npm run dev`).
#>
param(
    [switch]$SkipBuild,
    [switch]$IncludeFrontend
)

$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $RootDir

# Load root .env into current process environment (inherited by child processes)
$EnvFile = Join-Path $RootDir ".env"
if (Test-Path $EnvFile) {
    Get-Content $EnvFile | ForEach-Object {
        $line = $_.Trim()
        if ($line -and -not $line.StartsWith("#") -and $line.Contains("=")) {
            $parts = $line.Split("=", 2)
            $key = $parts[0].Trim()
            $val = $parts[1].Trim()
            if ($key) {
                [Environment]::SetEnvironmentVariable($key, $val, "Process")
            }
        }
    }
    Write-Host "Loaded environment variables from .env" -ForegroundColor Green
} else {
    Write-Warning "Root .env file not found. Ensure CROPCARE_DB_PASSWORD and CROPCARE_JWT_SECRET are set in your environment."
}

foreach ($requiredVar in @("CROPCARE_DB_PASSWORD", "CROPCARE_JWT_SECRET")) {
    if (-not [Environment]::GetEnvironmentVariable($requiredVar, "Process")) {
        throw "Required environment variable '$requiredVar' is not set. Copy .env.example to .env and configure it first."
    }
}

$StartedPids = @()

function Start-SpringService {
    param(
        [string]$ServiceDir,
        [string]$JarName
    )
    $FullDir = Join-Path $RootDir "BackEnd\$ServiceDir"
    Write-Host "Preparing $ServiceDir..." -ForegroundColor Cyan
    Push-Location $FullDir
    try {
        if (-not $SkipBuild) {
            & .\mvnw.cmd clean package -DskipTests
            if ($LASTEXITCODE -ne 0) {
                throw "Maven build failed for $ServiceDir"
            }
        }
        $JarPath = Join-Path $FullDir "target\$JarName"
        if (-not (Test-Path $JarPath)) {
            throw "JAR not found at $JarPath. Re-run without -SkipBuild."
        }
        $LogOut = Join-Path $FullDir "$ServiceDir.log"
        $LogErr = Join-Path $FullDir "$ServiceDir.err.log"
        $proc = Start-Process -FilePath "java" -ArgumentList "-jar", "`"$JarPath`"" -WorkingDirectory $FullDir -RedirectStandardOutput $LogOut -RedirectStandardError $LogErr -PassThru
        $script:StartedPids += "$ServiceDir=$($proc.Id)"
        Write-Host "  Started $ServiceDir (PID: $($proc.Id))" -ForegroundColor Green
    } finally {
        Pop-Location
    }
}

function Wait-HttpReady {
    param(
        [string]$Url,
        [string]$Name,
        [int]$TimeoutSeconds = 90
    )
    Write-Host "Waiting for $Name at $Url..." -ForegroundColor Yellow
    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    while ((Get-Date) -lt $deadline) {
        try {
            $resp = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 3
            if ($resp.StatusCode -ge 200 -and $resp.StatusCode -lt 400) {
                Write-Host "  $Name is UP." -ForegroundColor Green
                return
            }
        } catch {
            Start-Sleep -Seconds 2
        }
    }
    Write-Warning "$Name did not respond within $TimeoutSeconds seconds; continuing."
}

# 1. Service Discovery
Start-SpringService -ServiceDir "eureka-server" -JarName "eureka-server-0.0.1-SNAPSHOT.jar"
Wait-HttpReady -Url "http://localhost:8761" -Name "Eureka Server" -TimeoutSeconds 90

# 2. Auth & Core Domain Microservices (admin-officer-service is an empty scaffold and intentionally omitted)
$DomainServices = @(
    @{ Dir = "auth-service";         Jar = "auth-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "user-service";         Jar = "user-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "farmer-service";       Jar = "farmer-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "disease-service";      Jar = "disease-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "soil-service";         Jar = "soil-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "seedlab-service";      Jar = "seed-lab-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "scheme-service";       Jar = "scheme-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "notification-service"; Jar = "notification-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "report-service";       Jar = "report-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "weather-service";      Jar = "weather-service-0.0.1-SNAPSHOT.jar" },
    @{ Dir = "mandi-service";        Jar = "mandi-service-0.0.1-SNAPSHOT.jar" }
)

foreach ($svc in $DomainServices) {
    Start-SpringService -ServiceDir $svc.Dir -JarName $svc.Jar
}

# 3. API Gateway
Start-SpringService -ServiceDir "api-gateway" -JarName "api-gateway-0.0.1-SNAPSHOT.jar"

# 4. Python FastAPI AI Inference Service (Port 8090)
$AiDir = Join-Path $RootDir "BackEnd\disease-ai-service"
$VenvPython = Join-Path $AiDir ".venv\Scripts\python.exe"
if (-not (Test-Path $VenvPython)) {
    throw "Python virtual environment not found at $VenvPython. Create it with: cd BackEnd\disease-ai-service; python -m venv .venv; .\.venv\Scripts\pip install -r requirements.txt"
}
Write-Host "Starting Python AI Service (port 8090)..." -ForegroundColor Cyan
$AiLogOut = Join-Path $AiDir "ai-service.log"
$AiLogErr = Join-Path $AiDir "ai-service.err.log"
$aiProc = Start-Process -FilePath $VenvPython -ArgumentList "-m", "uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "8090" -WorkingDirectory $AiDir -RedirectStandardOutput $AiLogOut -RedirectStandardError $AiLogErr -PassThru
$StartedPids += "disease-ai-service=$($aiProc.Id)"
Write-Host "  Started disease-ai-service (PID: $($aiProc.Id))" -ForegroundColor Green

# 5. Optional Frontend Dev Server
if ($IncludeFrontend) {
    $FeDir = Join-Path $RootDir "FrontEnd"
    Write-Host "Starting React + Vite FrontEnd (port 5173)..." -ForegroundColor Cyan
    $FeLogOut = Join-Path $FeDir "frontend.log"
    $FeLogErr = Join-Path $FeDir "frontend.err.log"
    $feProc = Start-Process -FilePath "npm.cmd" -ArgumentList "run", "dev" -WorkingDirectory $FeDir -RedirectStandardOutput $FeLogOut -RedirectStandardError $FeLogErr -PassThru
    $StartedPids += "frontend=$($feProc.Id)"
    Write-Host "  Started FrontEnd (PID: $($feProc.Id))" -ForegroundColor Green
}

$StartedPids | Set-Content -Path (Join-Path $RootDir "pids.txt") -Encoding UTF8
Write-Host "`nAll requested services started. PIDs saved to pids.txt." -ForegroundColor Green
if (-not $IncludeFrontend) {
    Write-Host "To start the frontend separately, run: cd FrontEnd; npm run dev" -ForegroundColor Gray
}
