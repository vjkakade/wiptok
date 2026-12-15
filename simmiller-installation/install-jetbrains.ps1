$ErrorActionPreference = "Stop"

$package = Join-Path $PSScriptRoot "artifacts\simmiller-jetbrains-0.1.0.zip"
if (-not (Test-Path $package)) {
    throw "JetBrains package not found: $package. Run build-artifacts.ps1 first."
}

$idePaths = @(
    "$env:LOCALAPPDATA\Programs\IntelliJ IDEA*\bin\idea64.exe",
    "$env:LOCALAPPDATA\Programs\Android Studio*\bin\studio64.exe",
    "$env:ProgramFiles\JetBrains\IntelliJ IDEA*\bin\idea64.exe"
)

$ide = $idePaths |
    ForEach-Object { Get-ChildItem $_ -ErrorAction SilentlyContinue } |
    Select-Object -First 1

if (-not $ide) {
    throw "IntelliJ IDEA or Android Studio was not found. Install the ZIP from Settings > Plugins > Install Plugin from Disk."
}

Write-Host "Install this plugin from disk in $($ide.FullName):"
Write-Host $package
