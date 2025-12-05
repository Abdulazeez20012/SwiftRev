# SwiftRev - Installation Verification Script (PowerShell)

Write-Host "🔍 Verifying SwiftRev Installation..." -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Check Node.js
Write-Host "Checking Node.js... " -NoNewline
try {
    $nodeVersion = node -v
    Write-Host "✓ Found $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found" -ForegroundColor Red
    Write-Host "Please install Node.js 18+ from https://nodejs.org" -ForegroundColor Yellow
    $allGood = $false
}

# Check npm
Write-Host "Checking npm... " -NoNewline
try {
    $npmVersion = npm -v
    Write-Host "✓ Found v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found" -ForegroundColor Red
    $allGood = $false
}

# Check MongoDB
Write-Host "Checking MongoDB... " -NoNewline
try {
    $mongoVersion = mongod --version 2>$null
    if ($mongoVersion) {
        Write-Host "✓ Found MongoDB" -ForegroundColor Green
    } else {
        throw
    }
} catch {
    try {
        docker --version | Out-Null
        Write-Host "! MongoDB not found locally, but Docker is available" -ForegroundColor Yellow
        Write-Host "  You can use: docker-compose up -d mongodb" -ForegroundColor Yellow
    } catch {
        Write-Host "✗ MongoDB not found" -ForegroundColor Red
        Write-Host "Please install MongoDB or Docker" -ForegroundColor Yellow
    }
}

# Check Docker (optional)
Write-Host "Checking Docker... " -NoNewline
try {
    $dockerVersion = docker --version
    Write-Host "✓ Found Docker" -ForegroundColor Green
} catch {
    Write-Host "! Docker not found (optional)" -ForegroundColor Yellow
}

# Check if node_modules exists
Write-Host "Checking dependencies... " -NoNewline
if (Test-Path "node_modules") {
    Write-Host "✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✗ Dependencies not installed" -ForegroundColor Red
    Write-Host "Please run: npm install" -ForegroundColor Yellow
    $allGood = $false
}

# Check if .env exists
Write-Host "Checking environment configuration... " -NoNewline
if (Test-Path ".env") {
    Write-Host "✓ .env file exists" -ForegroundColor Green
} else {
    Write-Host "! .env file not found" -ForegroundColor Yellow
    Write-Host "Please run: Copy-Item .env.example .env" -ForegroundColor Yellow
}

# Check if dist folder exists (built)
Write-Host "Checking build... " -NoNewline
if (Test-Path "dist") {
    Write-Host "✓ Application built" -ForegroundColor Green
} else {
    Write-Host "! Application not built" -ForegroundColor Yellow
    Write-Host "Run: npm run build (optional for development)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📋 Project Structure:" -ForegroundColor Cyan

Write-Host "  Source files... " -NoNewline
if (Test-Path "src") {
    $fileCount = (Get-ChildItem -Path "src" -Filter "*.ts" -Recurse).Count
    Write-Host "✓ $fileCount TypeScript files" -ForegroundColor Green
} else {
    Write-Host "✗ src directory not found" -ForegroundColor Red
}

Write-Host "  Modules... " -NoNewline
if (Test-Path "src/modules") {
    $moduleCount = (Get-ChildItem -Path "src/modules" -Directory).Count
    Write-Host "✓ $moduleCount modules" -ForegroundColor Green
} else {
    Write-Host "✗ modules directory not found" -ForegroundColor Red
}

Write-Host "  Schemas... " -NoNewline
if (Test-Path "src/schemas") {
    $schemaCount = (Get-ChildItem -Path "src/schemas" -Filter "*.ts").Count
    Write-Host "✓ $schemaCount schemas" -ForegroundColor Green
} else {
    Write-Host "✗ schemas directory not found" -ForegroundColor Red
}

Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Cyan
$docFiles = @("README.md", "QUICKSTART.md", "API_TESTING.md", "DEPLOYMENT.md", "ARCHITECTURE.md")
foreach ($file in $docFiles) {
    Write-Host "  $file... " -NoNewline
    if (Test-Path $file) {
        Write-Host "✓" -ForegroundColor Green
    } else {
        Write-Host "✗" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "🔧 Configuration Files:" -ForegroundColor Cyan
$configFiles = @(".env.example", "tsconfig.json", "nest-cli.json", "package.json", "Dockerfile", "docker-compose.yml")
foreach ($file in $configFiles) {
    Write-Host "  $file... " -NoNewline
    if (Test-Path $file) {
        Write-Host "✓" -ForegroundColor Green
    } else {
        Write-Host "✗" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "🎯 Next Steps:" -ForegroundColor Cyan
Write-Host "  1. Ensure MongoDB is running"
Write-Host "  2. Configure .env file"
Write-Host "  3. Run: npm run start:dev"
Write-Host "  4. Visit: http://localhost:3000/api/docs"
Write-Host ""

if ($allGood) {
    Write-Host "✨ Installation verification complete!" -ForegroundColor Green
} else {
    Write-Host "⚠️  Some issues found. Please address them before proceeding." -ForegroundColor Yellow
}
