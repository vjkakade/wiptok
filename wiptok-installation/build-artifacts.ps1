$ErrorActionPreference = "Stop"

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$vscodeArtifacts = Join-Path $PSScriptRoot "vscode"
$jetBrainsArtifacts = Join-Path $PSScriptRoot "jetbrains"
New-Item -ItemType Directory -Path $vscodeArtifacts, $jetBrainsArtifacts -Force | Out-Null

Push-Location $repoRoot
try {
    pnpm --filter @wiptok/core test
    pnpm --filter wiptok-vscode test

    Push-Location (Join-Path $repoRoot "packages\wiptok-vscode")
    try {
        npx --yes @vscode/vsce@3 package `
            --out (Join-Path $vscodeArtifacts "wiptok-vscode-0.1.0.vsix") `
            --allow-missing-repository `
            --no-dependencies
    }
    finally {
        Pop-Location
    }

    Push-Location (Join-Path $repoRoot "packages\wiptok-jetbrains")
    try {
        node scripts/check-plugin.mjs
        gradle buildPlugin
    }
    finally {
        Pop-Location
    }

    $jetBrainsArchive = Get-ChildItem `
        (Join-Path $repoRoot "packages\wiptok-jetbrains\build\distributions") `
        -Filter "*.zip" |
        Sort-Object LastWriteTime -Descending |
        Select-Object -First 1

    if (-not $jetBrainsArchive) {
        throw "JetBrains plugin build did not produce a ZIP archive."
    }

    Copy-Item $jetBrainsArchive.FullName `
        (Join-Path $jetBrainsArtifacts "wiptok-jetbrains-0.1.0.zip") `
        -Force
}
finally {
    Pop-Location
}

Get-ChildItem $vscodeArtifacts, $jetBrainsArtifacts |
    Where-Object { $_.PSIsContainer -eq $false } |
    Select-Object Name, Length, FullName
