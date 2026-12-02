<#
.SYNOPSIS
  Weekend Game Jam — Automated Windows PC Pre-Flight Setup
  Installs Node, Git, GitHub CLI, Netlify CLI, logs in, creates a private repo
  from your game-jam-starter template, installs deps, and triggers the Windows
  Firewall prompt so iPhone Wi-Fi playtesting works out of the box.
#>

param(
  [string]$TemplateRepo = "",
  [string]$RepoName = ""
)

$ErrorActionPreference = "Stop"

function Write-Step($msg) {
  Write-Host "`n==> $msg" -ForegroundColor Cyan
}

function Refresh-Path {
  $machine = [System.Environment]::GetEnvironmentVariable("Path", "Machine")
  $user = [System.Environment]::GetEnvironmentVariable("Path", "User")
  $env:Path = "$machine;$user"
}

function Ensure-WingetPackage($cmdName, $wingetId) {
  if (-not (Get-Command $cmdName -ErrorAction SilentlyContinue)) {
    Write-Host "Installing $wingetId..." -ForegroundColor Yellow
    winget install --id $wingetId -e --accept-package-agreements --accept-source-agreements --silent
    Refresh-Path
  } else {
    Write-Host "$cmdName is already installed." -ForegroundColor DarkGray
  }
}

Write-Host "=========================================" -ForegroundColor Magenta
Write-Host "  Weekend Game Jam — Windows PC Setup    " -ForegroundColor Magenta
Write-Host "=========================================" -ForegroundColor Magenta

# 1. PowerShell execution policy so npm/netlify scripts never get blocked
Write-Step "1/7 Configuring PowerShell script policy..."
try {
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
} catch {
  Write-Host "Execution policy already managed; continuing." -ForegroundColor DarkGray
}

# 2. Install Node.js LTS, Git, and GitHub CLI
Write-Step "2/7 Checking Node.js, Git, and GitHub CLI..."
Ensure-WingetPackage "node" "OpenJS.NodeJS.LTS"
Ensure-WingetPackage "git" "Git.Git"
Ensure-WingetPackage "gh" "GitHub.cli"

# Verify tools are reachable
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node installed, but PATH needs a fresh window. Close PowerShell, reopen it, and run this script again." -ForegroundColor Red
  exit 1
}

# 3. Ensure Git author identity is configured so auto-commits never fail
Write-Step "3/7 Checking Git identity..."
$gitName = git config --global user.name 2>$null
$gitEmail = git config --global user.email 2>$null
if (-not $gitName) {
  git config --global user.name "Weekend Game Jam"
}
if (-not $gitEmail) {
  git config --global user.email "gamejam@local"
}
git config --global init.defaultBranch main

# 4. Install Netlify CLI
Write-Step "4/7 Checking Netlify CLI..."
if (-not (Get-Command netlify -ErrorAction SilentlyContinue)) {
  npm install -g netlify-cli
  Refresh-Path
} else {
  Write-Host "netlify-cli is already installed." -ForegroundColor DarkGray
}

# 5. Browser OAuth logins (GitHub + Netlify)
Write-Step "5/7 Signing into GitHub & Netlify (browser will open)..."
gh auth status 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Log into YOUR GitHub account in the browser..." -ForegroundColor Yellow
  gh auth login --web -p https -h github.com
  gh auth setup-git
} else {
  Write-Host "GitHub CLI already logged in." -ForegroundColor DarkGray
  gh auth setup-git
}

netlify status 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Log into YOUR Netlify account in the browser..." -ForegroundColor Yellow
  netlify login
} else {
  Write-Host "Netlify CLI already logged in." -ForegroundColor DarkGray
}

# 6. Create private repo from template & clone to Desktop
Write-Step "6/7 Creating game repo from template..."
if (-not $TemplateRepo) {
  $TemplateRepo = Read-Host "Enter your template repo (e.g. yourusername/game-jam-starter)"
}
if (-not $RepoName) {
  $RepoName = Read-Host "Enter a new repo name for this PC (e.g. jam-bro1)"
}

$workspaceRoot = Join-Path ([Environment]::GetFolderPath("Desktop")) "GameJam"
New-Item -ItemType Directory -Force -Path $workspaceRoot | Out-Null
Set-Location $workspaceRoot

$targetDir = Join-Path $workspaceRoot $RepoName
if (Test-Path $targetDir) {
  Write-Host "Folder $targetDir already exists; skipping clone." -ForegroundColor Yellow
} else {
  gh repo create $RepoName --template $TemplateRepo --private --clone
}

Set-Location $targetDir
Write-Host "Installing dependencies natively for Windows..." -ForegroundColor Yellow
npm install

# 7. Trigger Windows Firewall allow prompt once
Write-Step "7/7 Triggering Windows Firewall check..."
Write-Host "Starting dev server briefly." -ForegroundColor Yellow
Write-Host "--> If Windows Defender Firewall pops up, check 'Private networks' and click ALLOW." -ForegroundColor Green
Write-Host "--> Once you see the Local/Network URLs, press Ctrl+C to finish setup." -ForegroundColor Green
npm run dev

Write-Host "`n=========================================" -ForegroundColor Green
Write-Host "  ALL SET! Open this folder in Antigravity:" -ForegroundColor Green
Write-Host "  $targetDir" -ForegroundColor White
Write-Host "=========================================" -ForegroundColor Green
