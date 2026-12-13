# Windows vazifalarini to'xtatib, platforma va tunnel yopilganini tekshiradi.
param([switch]$NoPause)
$ErrorActionPreference = 'Stop'

try {
    foreach ($component in @('proxy', 'backend')) {
        $taskName = "Nazorat-$component"
        $task = Get-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue
        if ($task -and $task.State -eq 'Running') {
            Stop-ScheduledTask -TaskName $taskName
        }
    }

    $deadline = (Get-Date).AddSeconds(20)
    do {
        $running = @(Get-ScheduledTask -TaskName 'Nazorat-backend', 'Nazorat-proxy' -ErrorAction SilentlyContinue |
            Where-Object { $_.State -eq 'Running' })
        $listeners = @(Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue |
            Where-Object { $_.LocalPort -in @(3000, 4040) })
        if ($running.Count -eq 0 -and $listeners.Count -eq 0) {
            Write-Host "Platforma va internet tunneli to'xtatildi."
            Write-Host "Qayta ochish uchun Nazorat panelidagi 'Ishga tushirish' tugmasini bosing."
            exit 0
        }
        Start-Sleep -Seconds 1
    } while ((Get-Date) -lt $deadline)
    throw "To'xtash tasdiqlanmadi. Task Scheduler'dagi Nazorat vazifalari va 3000/4040 portlarini tekshiring."
} catch {
    Write-Host "Xato: $($_.Exception.Message)" -ForegroundColor Red
    if (-not $NoPause) { Read-Host 'Oynani yopish uchun Enter bosing' | Out-Null }
    exit 1
}
