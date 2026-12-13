# Windows vazifasi uchun Node/tunnel jarayonini xatodan keyin qayta boshlaydi.
param(
    [Parameter(Mandatory = $true)][ValidateSet('backend', 'proxy')][string]$Component
)
$ErrorActionPreference = 'Stop'
$projectDirectory = Split-Path $PSScriptRoot -Parent
Set-Location -LiteralPath $projectDirectory
$runtimeDirectory = Join-Path $projectDirectory '.local/hosting'
New-Item -ItemType Directory -Force -Path $runtimeDirectory | Out-Null
$env:NODE_ENV = 'production'
$env:NAZORAT_SELF_HOSTED = 'true'
$providerPath = Join-Path $runtimeDirectory 'provider.txt'
$provider = if (Test-Path -LiteralPath $providerPath) { (Get-Content -LiteralPath $providerPath -Raw).Trim() } else { 'cloudflare' }
$env:NAZORAT_PROXY = $provider
if ($Component -eq 'backend') {
    $program = (Get-Content -LiteralPath (Join-Path $runtimeDirectory 'node-path.txt') -Raw).Trim()
    $arguments = @('backend/server.mjs')
} elseif ($provider -eq 'ngrok') {
    $program = Join-Path $runtimeDirectory 'ngrok.exe'
    $arguments = @('http', 'http://127.0.0.1:3000', '--config', (Join-Path $runtimeDirectory 'ngrok.yml'), '--inspect=false', '--log', (Join-Path $runtimeDirectory 'ngrok.log'), '--log-format', 'json')
} else {
    $program = Join-Path $runtimeDirectory 'cloudflared.exe'
    $arguments = @('tunnel', '--no-autoupdate', '--protocol', 'http2', '--url', 'http://127.0.0.1:3000', '--logfile', (Join-Path $runtimeDirectory 'tunnel.log'))
}
while ($true) {
    try {
        # Native stderr tunnel diagnostikasi uchun ishlatiladi; uni terminating error qilmang.
        $ErrorActionPreference = 'Continue'
        & $program @arguments 2>&1 | Out-File -LiteralPath (Join-Path $runtimeDirectory "$Component.log") -Append -Encoding utf8
        $ErrorActionPreference = 'Stop'
    } catch {
        Add-Content -LiteralPath (Join-Path $runtimeDirectory "$Component.log") -Value "$(Get-Date -Format o): jarayon to'xtadi."
    }
    Start-Sleep -Seconds 5
}
