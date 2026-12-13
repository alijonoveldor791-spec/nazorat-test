# Ngrok tokenini mahalliy yashirin oynada oladi va Windows tunnelini hisobga ulaydi.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
$runtimeDirectory = Join-Path (Split-Path $PSScriptRoot -Parent) '.local/hosting'
$program = Join-Path $runtimeDirectory 'ngrok.exe'
if (-not (Test-Path -LiteralPath $program)) { throw 'Ngrok dasturi hali yuklanmagan.' }
$form = New-Object Windows.Forms.Form
$form.Text = 'Nazorat - ngrok hisobini ulash'
$form.Size = New-Object Drawing.Size(540, 225)
$form.StartPosition = 'CenterScreen'
$form.TopMost = $true
$label = New-Object Windows.Forms.Label
$label.Text = "Ngrok panelidagi Your Authtoken qiymatini kiriting.`r`nToken faqat shu kompyuterda saqlanadi. Chatga yubormang."
$label.SetBounds(15, 15, 490, 45)
$link = New-Object Windows.Forms.LinkLabel
$link.Text = 'dashboard.ngrok.com/get-started/your-authtoken'
$link.SetBounds(15, 65, 490, 25)
$link.Add_LinkClicked({ Start-Process 'https://dashboard.ngrok.com/get-started/your-authtoken' })
$inputBox = New-Object Windows.Forms.TextBox
$inputBox.UseSystemPasswordChar = $true
$inputBox.SetBounds(15, 95, 490, 25)
$button = New-Object Windows.Forms.Button
$button.Text = 'Ulash'
$button.SetBounds(385, 135, 120, 30)
$button.DialogResult = [Windows.Forms.DialogResult]::OK
$form.AcceptButton = $button
$form.Controls.AddRange(@($label, $link, $inputBox, $button))
if ($form.ShowDialog() -ne [Windows.Forms.DialogResult]::OK) { $form.Dispose(); exit }
$token = $inputBox.Text.Trim()
$inputBox.Clear()
$form.Dispose()
if ($token -notmatch '^[a-zA-Z0-9_-]{20,200}$') { throw 'Faqat authtoken qiymatini kiriting, buyruqni emas.' }
$configPath = Join-Path $runtimeDirectory 'ngrok.yml'
# Faylni token yozilishidan avval faqat joriy foydalanuvchi, SYSTEM va administratorlarga cheklaydi.
if (-not (Test-Path -LiteralPath $configPath)) { New-Item -ItemType File -Path $configPath | Out-Null }
$userSid = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value
& icacls.exe $configPath /inheritance:r /grant:r "*${userSid}:(F)" '*S-1-5-18:(F)' '*S-1-5-32-544:(F)' | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Token fayli ruxsatlarini cheklab bolmadi.' }
$config = "version: '3'`r`nagent:`r`n  authtoken: '$token'`r`n  web_addr: '127.0.0.1:4040'`r`n"
[IO.File]::WriteAllText($configPath, $config, [Text.UTF8Encoding]::new($false))
$token = $null
$config = $null
& $program config check --config $configPath | Out-Null
if ($LASTEXITCODE -ne 0) { throw 'Ngrok konfiguratsiyasi yaroqsiz.' }
Set-Content -LiteralPath (Join-Path $runtimeDirectory 'provider.txt') -Value 'ngrok'
foreach ($component in @('proxy', 'backend')) { Stop-ScheduledTask -TaskName "Nazorat-$component" }
Start-Sleep -Seconds 3
foreach ($component in @('backend', 'proxy')) { Start-ScheduledTask -TaskName "Nazorat-$component" }
Write-Output 'Ngrok hisobiga ulanish boshlandi. Token ko rsatilmadi.'
