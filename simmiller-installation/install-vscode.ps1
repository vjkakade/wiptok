$ErrorActionPreference = "Stop"

$package = Join-Path $PSScriptRoot "artifacts\simmiller-vscode-0.1.0.vsix"
if (-not (Test-Path $package)) {
    throw "VS Code package not found: $package. Run build-artifacts.ps1 first."
}

$code = Get-Command code -ErrorAction SilentlyContinue
if (-not $code) {
    throw "VS Code CLI 'code' was not found on PATH."
}

& $code.Source --install-extension $package --force
