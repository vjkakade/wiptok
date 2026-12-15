$ErrorActionPreference = "Stop"

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$artifacts = Join-Path $PSScriptRoot "artifacts"
New-Item -ItemType Directory -Path $artifacts -Force | Out-Null

Push-Location $repoRoot
try {
    pnpm --filter @simmiller/core test
    pnpm --filter simmiller-vscode test

    Push-Location (Join-Path $repoRoot "packages\simmiller-vscode")
    try {
        npx --yes @vscode/vsce@3 package `
            --out (Join-Path $artifacts "simmiller-vscode-0.1.0.vsix") `
            --allow-missing-repository `
            --no-dependencies
    }
    finally {
        Pop-Location
    }

    Push-Location (Join-Path $repoRoot "packages\simmiller-jetbrains")
    try {
        node scripts/check-plugin.mjs
        gradle buildPlugin
    }
    finally {
        Pop-Location
    }

    $jetBrainsArchive = Get-ChildItem `
        (Join-Path $repoRoot "packages\simmiller-jetbrains\build\distributions") `
        -Filter "*.zip" |
        Sort-Object LastWriteTime -Descending |
        Select-Object -First 1

    if (-not $jetBrainsArchive) {
        throw "JetBrains plugin build did not produce a ZIP archive."
    }

    Copy-Item $jetBrainsArchive.FullName `
        (Join-Path $artifacts "simmiller-jetbrains-0.1.0.zip") `
        -Force
}
finally {
    Pop-Location
}

Get-ChildItem $artifacts | Select-Object Name, Length, FullName
