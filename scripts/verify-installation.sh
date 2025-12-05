#!/bin/bash

# SwiftRev - Installation Verification Script

echo "🔍 Verifying SwiftRev Installation..."
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo -n "Checking Node.js... "
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓${NC} Found $NODE_VERSION"
else
    echo -e "${RED}✗${NC} Node.js not found"
    echo "Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi

# Check npm
echo -n "Checking npm... "
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓${NC} Found v$NPM_VERSION"
else
    echo -e "${RED}✗${NC} npm not found"
    exit 1
fi

# Check MongoDB
echo -n "Checking MongoDB... "
if command -v mongod &> /dev/null; then
    MONGO_VERSION=$(mongod --version | head -n 1)
    echo -e "${GREEN}✓${NC} Found MongoDB"
elif command -v docker &> /dev/null; then
    echo -e "${YELLOW}!${NC} MongoDB not found locally, but Docker is available"
    echo "  You can use: docker-compose up -d mongodb"
else
    echo -e "${RED}✗${NC} MongoDB not found"
    echo "Please install MongoDB or Docker"
fi

# Check Docker (optional)
echo -n "Checking Docker... "
if command -v docker &> /dev/null; then
    DOCKER_VERSION=$(docker --version)
    echo -e "${GREEN}✓${NC} Found Docker"
else
    echo -e "${YELLOW}!${NC} Docker not found (optional)"
fi

# Check if node_modules exists
echo -n "Checking dependencies... "
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓${NC} Dependencies installed"
else
    echo -e "${RED}✗${NC} Dependencies not installed"
    echo "Please run: npm install"
    exit 1
fi

# Check if .env exists
echo -n "Checking environment configuration... "
if [ -f ".env" ]; then
    echo -e "${GREEN}✓${NC} .env file exists"
else
    echo -e "${YELLOW}!${NC} .env file not found"
    echo "Please run: cp .env.example .env"
fi

# Check if dist folder exists (built)
echo -n "Checking build... "
if [ -d "dist" ]; then
    echo -e "${GREEN}✓${NC} Application built"
else
    echo -e "${YELLOW}!${NC} Application not built"
    echo "Run: npm run build (optional for development)"
fi

echo ""
echo "📋 Project Structure:"
echo -n "  Source files... "
if [ -d "src" ]; then
    FILE_COUNT=$(find src -type f -name "*.ts" | wc -l)
    echo -e "${GREEN}✓${NC} $FILE_COUNT TypeScript files"
else
    echo -e "${RED}✗${NC} src directory not found"
fi

echo -n "  Modules... "
if [ -d "src/modules" ]; then
    MODULE_COUNT=$(find src/modules -maxdepth 1 -type d | wc -l)
    echo -e "${GREEN}✓${NC} $((MODULE_COUNT - 1)) modules"
else
    echo -e "${RED}✗${NC} modules directory not found"
fi

echo -n "  Schemas... "
if [ -d "src/schemas" ]; then
    SCHEMA_COUNT=$(find src/schemas -type f -name "*.ts" | wc -l)
    echo -e "${GREEN}✓${NC} $SCHEMA_COUNT schemas"
else
    echo -e "${RED}✗${NC} schemas directory not found"
fi

echo ""
echo "📚 Documentation:"
FILES=("README.md" "QUICKSTART.md" "API_TESTING.md" "DEPLOYMENT.md" "ARCHITECTURE.md")
for file in "${FILES[@]}"; do
    echo -n "  $file... "
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC}"
    else
        echo -e "${RED}✗${NC}"
    fi
done

echo ""
echo "🔧 Configuration Files:"
CONFIG_FILES=(".env.example" "tsconfig.json" "nest-cli.json" "package.json" "Dockerfile" "docker-compose.yml")
for file in "${CONFIG_FILES[@]}"; do
    echo -n "  $file... "
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC}"
    else
        echo -e "${RED}✗${NC}"
    fi
done

echo ""
echo "🎯 Next Steps:"
echo "  1. Ensure MongoDB is running"
echo "  2. Configure .env file"
echo "  3. Run: npm run start:dev"
echo "  4. Visit: http://localhost:3000/api/docs"
echo ""
echo "✨ Installation verification complete!"
