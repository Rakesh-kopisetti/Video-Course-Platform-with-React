#!/bin/bash
# Start Docker Desktop on Windows using PowerShell

Write-Host "Starting Docker Desktop..."

# Check if Docker is installed
$dockerPath = Get-Command docker -ErrorAction SilentlyContinue

if (-not $dockerPath) {
    Write-Host "Docker is not installed or not in PATH"
    exit 1
}

# Try to start Docker Desktop
$dockerDesktop = "C:\Program Files\Docker\Docker\Docker Desktop.exe"

if (Test-Path $dockerDesktop) {
    & $dockerDesktop
    Write-Host "Docker Desktop is starting..."
    Start-Sleep -Seconds 5
} else {
    Write-Host "Docker Desktop not found at expected location"
}

# Wait for Docker daemon to be ready
$maxAttempts = 30
$attempts = 0

while ($attempts -lt $maxAttempts) {
    try {
        docker ps | Out-Null
        Write-Host "Docker is ready!"
        break
    } catch {
        $attempts++
        if ($attempts -lt $maxAttempts) {
            Write-Host "Waiting for Docker... ($attempts/$maxAttempts)"
            Start-Sleep -Seconds 2
        }
    }
}

if ($attempts -eq $maxAttempts) {
    Write-Host "Docker failed to start"
    exit 1
}

Write-Host "Docker is running. Starting application with docker-compose..."
docker-compose up --build
