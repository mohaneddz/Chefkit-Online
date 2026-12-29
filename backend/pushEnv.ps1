# Adds the API's variables to the chefkit-backend Vercel project (production).
# GROQ_API_KEY also goes to chefkit-online, whose own companion route needs it.
# Run `vercel login` first, then:
#   .\pushEnv.ps1 -EnvFile <path to .env> -ServiceAccountKey <path to serviceAccountKey.json>
param(
    [Parameter(Mandatory = $true)][string]$EnvFile,
    [Parameter(Mandatory = $true)][string]$ServiceAccountKey
)

$ErrorActionPreference = "Stop"
$env:VERCEL_ORG_ID = "team_SCNJ1txWrfTrCNsy53s83Kya"
$env:VERCEL_PROJECT_ID = "prj_h7E7LSEMmbdS28rk0j0er7x7Ty4W"
$websiteProjectId = "prj_rZ4mJtFdEgbXyk3SwqSu1jgtvm0x"

$required = "SUPABASE_URL", "SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"
$optional = "CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET",
    "CRON_SECRET", "SUPABASE_PASSWORD_RESET_REDIRECT", "GROQ_API_KEY"

$envPath = (Resolve-Path -LiteralPath $EnvFile).Path
$keyPath = (Resolve-Path -LiteralPath $ServiceAccountKey).Path
$vercel = (Get-Command vercel.cmd).Source

$values = @{}
foreach ($line in Get-Content -LiteralPath $envPath -Encoding UTF8) {
    if ($line -match '^\s*(?:export\s+)?([A-Za-z_]\w*)\s*=\s*(.*?)\s*$') {
        $values[$Matches[1]] = $Matches[2] -replace '^(["''])(.*)\1$', '$2'
    }
}

$missing = $required | Where-Object { -not $values[$_] }
if ($missing) { throw "Missing in $envPath : $($missing -join ', ')" }

$key = Get-Content -LiteralPath $keyPath -Raw | ConvertFrom-Json
if ($key.type -ne "service_account") { throw "$keyPath is not a service account key" }

if (-not $values["CRON_SECRET"]) {
    $bytes = New-Object byte[] 32
    [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    $values["CRON_SECRET"] = -join ($bytes | ForEach-Object { $_.ToString("x2") })
}

# Values go through stdin so they never appear in a command line or in history.
function Add-VercelVariable([string]$Name, [string]$ValueFile) {
    $process = Start-Process -FilePath $vercel -NoNewWindow -Wait -PassThru -RedirectStandardInput $ValueFile `
        -ArgumentList "env", "add", $Name, "--environment", "production", "--sensitive", "--force", "--yes"
    if ($process.ExitCode -ne 0) { throw "vercel env add $Name failed" }
}

$valueFile = [IO.Path]::GetTempFileName()
try {
    foreach ($name in $required + $optional) {
        if (-not $values[$name]) { Write-Host "Skipping $name (not set)"; continue }
        [IO.File]::WriteAllText($valueFile, $values[$name])
        Add-VercelVariable $name $valueFile
    }
    Add-VercelVariable "FIREBASE_CREDENTIALS_JSON" $keyPath

    if ($values["GROQ_API_KEY"]) {
        $env:VERCEL_PROJECT_ID = $websiteProjectId
        [IO.File]::WriteAllText($valueFile, $values["GROQ_API_KEY"])
        Add-VercelVariable "GROQ_API_KEY" $valueFile
    }
}
finally {
    Remove-Item -LiteralPath $valueFile -Force
}

Write-Host "Done. Redeploy chefkit-backend and chefkit-online so the new values take effect."
