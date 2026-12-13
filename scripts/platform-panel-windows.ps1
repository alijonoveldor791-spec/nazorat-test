# Bitta Windows panelida server va tunnelni boshlash hamda to'xtatishni boshqaradi.
param([switch]$Verify)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
$projectDirectory = Split-Path $PSScriptRoot -Parent
$script:operation = $null
$script:verificationStage = 0
$script:verificationFailed = $false

$form = New-Object Windows.Forms.Form
$form.Text = 'Nazorat boshqaruv paneli'
$form.ClientSize = New-Object Drawing.Size(560, 340)
$form.StartPosition = 'CenterScreen'
$form.FormBorderStyle = 'FixedDialog'
$form.MaximizeBox = $false

$status = New-Object Windows.Forms.Label
$status.SetBounds(20, 20, 520, 30)
$status.Text = 'Amalni tanlang.'
$startButton = New-Object Windows.Forms.Button
$startButton.Text = 'Ishga tushirish'
$startButton.SetBounds(20, 60, 250, 45)
$stopButton = New-Object Windows.Forms.Button
$stopButton.Text = "O'chirish"
$stopButton.SetBounds(290, 60, 250, 45)
$outputBox = New-Object Windows.Forms.TextBox
$outputBox.SetBounds(20, 120, 520, 175)
$outputBox.Multiline = $true
$outputBox.ReadOnly = $true
$outputBox.ScrollBars = 'Vertical'
$note = New-Object Windows.Forms.Label
$note.SetBounds(20, 308, 520, 25)
$note.Text = 'Panelni yopish serverni to''xtatmaydi.'
$form.Controls.AddRange(@($status, $startButton, $stopButton, $outputBox, $note))

function startOperation([string]$Action) {
    if ($script:operation) { return }
    $fileName = if ($Action -eq 'start') { 'start-platform-windows.ps1' } else { 'stop-platform-windows.ps1' }
    $option = if ($Action -eq 'start') { '-NoBrowser' } else { '-NoPause' }
    $info = New-Object Diagnostics.ProcessStartInfo
    $info.FileName = Join-Path $PSHOME 'powershell.exe'
    $info.Arguments = '-NoProfile -NonInteractive -ExecutionPolicy Bypass -File "{0}" {1}' -f (Join-Path $PSScriptRoot $fileName), $option
    $info.WorkingDirectory = $projectDirectory
    $info.UseShellExecute = $false
    $info.CreateNoWindow = $true
    $info.RedirectStandardOutput = $true
    $info.RedirectStandardError = $true
    $process = New-Object Diagnostics.Process
    $process.StartInfo = $info
    try {
        [void]$process.Start()
        $script:operation = @{
            Process = $process
            Output = $process.StandardOutput.ReadToEndAsync()
            Error = $process.StandardError.ReadToEndAsync()
            Action = $Action
        }
        $startButton.Enabled = $false
        $stopButton.Enabled = $false
        $status.Text = if ($Action -eq 'start') { "Ishga tushirilmoqda..." } else { "To'xtatilmoqda..." }
        $outputBox.Text = ''
    } catch {
        $process.Dispose()
        $status.Text = 'Xato'
        $outputBox.Text = $_.Exception.Message
        $script:verificationFailed = $true
        if ($Verify) { $form.Close() }
    }
}

$startButton.Add_Click({ startOperation 'start' })
$stopButton.Add_Click({ startOperation 'stop' })
$timer = New-Object Windows.Forms.Timer
$timer.Interval = 250
$timer.Add_Tick({
    $operation = $script:operation
    if (-not $operation -or -not $operation.Process.HasExited) { return }
    if (-not $operation.Output.IsCompleted -or -not $operation.Error.IsCompleted) { return }
    $success = $operation.Process.ExitCode -eq 0
    $outputBox.Text = $operation.Output.Result + $operation.Error.Result
    $status.Text = if (-not $success) { 'Xato: tafsilotlarni tekshiring.' }
        elseif ($operation.Action -eq 'start') { 'Platforma ishga tushdi.' }
        else { "Platforma o'chirildi." }
    $operation.Process.Dispose()
    $script:operation = $null
    $startButton.Enabled = $true
    $stopButton.Enabled = $true
    if ($Verify) {
        Write-Output $outputBox.Text
        if (-not $success) { $script:verificationFailed = $true; $form.Close(); return }
        if ($script:verificationStage -eq 0) {
            $script:verificationStage = 1
            $stopButton.PerformClick()
        } else { $form.Close() }
    }
})
$form.Add_FormClosing({ param($sender, $eventArgs)
    if ($script:operation) { $eventArgs.Cancel = $true }
})
$form.Add_Shown({
    $timer.Start()
    if ($Verify) { $startButton.PerformClick() }
})
try { [void]$form.ShowDialog() }
finally { $timer.Stop(); $timer.Dispose(); $form.Dispose() }
if ($script:verificationFailed) { exit 1 }
