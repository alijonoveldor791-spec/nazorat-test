# Mavjud Windows vazifalari orqali baza, server va tunnelni bir bosishda ochadi.
param([switch]$NoBrowser)
$ErrorActionPreference = 'Stop'
$projectDirectory = Split-Path $PSScriptRoot -Parent
Set-Location -LiteralPath $projectDirectory

try {
    foreach ($component in @('backend', 'proxy')) {
        $taskName = "Nazorat-$component"
        $task = Get-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue
        if (-not $task) {
            throw "$taskName topilmadi. Avval scripts/install-host-windows.ps1 sozlamasi kerak."
        }
        if ($task.State -ne 'Running') {
            Write-Host "$taskName ishga tushirilmoqda..."
            Start-ScheduledTask -TaskName $taskName
        }
    }

    $localUrl = 'http://127.0.0.1:3000'
    $ready = $false
    $readinessError = 'Bosh sahifa hali tekshirilmadi.'
    $deadline = (Get-Date).AddSeconds(45)
    Write-Host "Baza va platforma tayyor bo'lishi kutilmoqda..."
    while ((Get-Date) -lt $deadline) {
        try {
            $response = Invoke-WebRequest -Uri $localUrl -UseBasicParsing -TimeoutSec 2
            $bundle = [regex]::Match($response.Content, '/app/[^"''\s]+\.js')
            $readinessError = "Bosh sahifada JS bundle havolasi topilmadi (HTTP $($response.StatusCode))."
            if ($response.StatusCode -eq 200 -and $bundle.Success) {
                $readinessError = "JS bundle yuklanmadi: $($bundle.Value)."
                $asset = Invoke-WebRequest -Uri ($localUrl + $bundle.Value) -UseBasicParsing -TimeoutSec 2
                if ($asset.StatusCode -eq 200) { $ready = $true; break }
            }
        } catch { $readinessError = $_.Exception.Message }
        Start-Sleep -Seconds 1
    }
    if (-not $ready) {
        throw "Platforma tayyor bo'lmadi: $readinessError .local/hosting/backend.log ni tekshiring; bundle bo'lmasa npm.cmd run build bajaring."
    }
    Write-Host "Baza va platforma tayyor: $localUrl"

    $publicUrl = $null
    $tunnelLog = '.local/hosting/proxy.log'
    $providerPath = Join-Path $projectDirectory '.local/hosting/provider.txt'
    if ((Test-Path -LiteralPath $providerPath) -and
        (Get-Content -LiteralPath $providerPath -Raw).Trim() -eq 'ngrok') {
        $tunnelLog = '.local/hosting/ngrok.log'
        $tunnelDeadline = (Get-Date).AddSeconds(15)
        Write-Host 'Internet havolasi tekshirilmoqda...'
        do {
            try {
                $tunnels = Invoke-RestMethod -Uri 'http://127.0.0.1:4040/api/tunnels' -TimeoutSec 2
                $publicUrl = ($tunnels.tunnels | Where-Object { $_.public_url -like 'https://*' } |
                    Select-Object -First 1).public_url
            } catch { }
            if ($publicUrl) { break }
            Start-Sleep -Milliseconds 500
        } while ((Get-Date) -lt $tunnelDeadline)
    }
    if ($publicUrl) { Write-Host "Internet havolasi: $publicUrl" }
    else { Write-Host "Internet havolasi hali tasdiqlanmadi. Lokal sayt tayyor. Holat: $tunnelLog" }
    if (-not $NoBrowser) { Start-Process $localUrl }
} catch {
    Write-Host "Xato: $($_.Exception.Message)" -ForegroundColor Red
    if (-not $NoBrowser) { Read-Host 'Oynani yopish uchun Enter bosing' | Out-Null }
    exit 1
}
