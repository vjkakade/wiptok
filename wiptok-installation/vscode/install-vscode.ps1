$ErrorActionPreference = "Stop"

$package = Join-Path $PSScriptRoot "wiptok-vscode-0.1.0.vsix"
if (-not (Test-Path $package)) {
    throw "VS Code package not found: $package. Run build-artifacts.ps1 first."
}

$code = Get-Command code -ErrorAction SilentlyContinue
if (-not $code) {
    throw "VS Code CLI 'code' was not found on PATH."
}

$previousNodeOptions = $env:NODE_OPTIONS
try {
    $env:NODE_OPTIONS = (@($previousNodeOptions, "--no-deprecation") -join " ").Trim()
    & $code.Source --install-extension $package --force
    if ($LASTEXITCODE -ne 0) {
        throw "VS Code failed to install Wiptok with exit code $LASTEXITCODE."
    }
}
finally {
    $env:NODE_OPTIONS = $previousNodeOptions
}
