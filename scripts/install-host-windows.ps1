# Administrator sifatida server va tunnelni Windows yuklanishiga bog'laydi.
$ErrorActionPreference = 'Stop'
$projectDirectory = Split-Path $PSScriptRoot -Parent
$runtimeDirectory = Join-Path $projectDirectory '.local/hosting'
$providerPath = Join-Path $runtimeDirectory 'provider.txt'
$provider = if (Test-Path -LiteralPath $providerPath) { (Get-Content -LiteralPath $providerPath -Raw).Trim() } else { 'cloudflare' }
$tunnelProgram = if ($provider -eq 'ngrok') { 'ngrok.exe' } else { 'cloudflared.exe' }
if (-not (Test-Path -LiteralPath (Join-Path $runtimeDirectory $tunnelProgram))) {
    throw "Avval $tunnelProgram ni .local/hosting ichiga joylang."
}
New-Item -ItemType Directory -Force -Path $runtimeDirectory | Out-Null
(Get-Command node -ErrorAction Stop).Source | Set-Content -LiteralPath (Join-Path $runtimeDirectory 'node-path.txt')
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit ([TimeSpan]::Zero) -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
$principal = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType ServiceAccount -RunLevel Highest
foreach ($component in @('backend', 'proxy')) {
    $scriptPath = Join-Path $PSScriptRoot 'host-windows.ps1'
    $arguments = '-NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File "{0}" -Component {1}' -f $scriptPath, $component
    $action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument $arguments -WorkingDirectory $projectDirectory
    $trigger = New-ScheduledTaskTrigger -AtStartup
    $taskName = "Nazorat-$component"
    Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Settings $settings -Principal $principal -Force | Out-Null
    Start-ScheduledTask -TaskName $taskName
}
Write-Output 'Nazorat serveri va tunnel avtomatik ishga tushiriladi. Holat: .local/hosting ichida.'
