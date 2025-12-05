# Quick Start Guide

Get **SwiftRev** running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB 7.0+ installed (or Docker)
- Git installed

## Step 1: Clone and Install (2 minutes)

```bash
# Clone the repository
git clone <repository-url>
cd swiftrev-backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
```

## Step 2: Start Database (1 minute)

### Option A: Using Docker (Recommended)
```bash
docker-compose up -d mongodb
```

### Option B: Local MongoDB
```bash
# Make sure MongoDB is running
mongod
```

## Step 3: Start Application (1 minute)

```bash
# Development mode with hot reload
npm run start:dev
```

Wait for:
```
🚀 Application is running on: http://localhost:3000
📚 Swagger documentation: http://localhost:3000/api/docs
```

## Step 4: Test the API (1 minute)

### Open Swagger UI
Visit: http://localhost:3000/api/docs

### Or use cURL

1. **Register a user:**
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@test.com",
    "phone": "+1234567890",
    "password": "password123",
    "role": "admin"
  }'
```

2. **Login:**
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@test.com",
    "password": "password123"
  }'
```

Copy the `accessToken` from the response.

3. **Get dashboard stats:**
```bash
curl -X GET http://localhost:3000/api/v1/dashboard/stats \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Step 5: Explore (Optional)

### Seed Sample Data
```bash
npm run seed
```

### View Logs
```bash
tail -f logs/combined.log
```

### Run Tests
```bash
npm run test
```

## Common Issues

### Port 3000 already in use
```bash
# Change PORT in .env file
PORT=3001
```

### MongoDB connection failed
```bash
# Check MongoDB is running
docker ps  # for Docker
# or
ps aux | grep mongod  # for local MongoDB

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/healthcare_financial_db
```

### Module not found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Read the full documentation**: [README.md](README.md)
2. **Test the API**: [API_TESTING.md](API_TESTING.md)
3. **Deploy to production**: [DEPLOYMENT.md](DEPLOYMENT.md)
4. **Understand the architecture**: [ARCHITECTURE.md](ARCHITECTURE.md)

## Default Credentials (After Seeding)

- **Admin**: admin@healthcare.com / admin123
- **Finance**: finance@healthcare.com / finance123
- **Agent**: agent@healthcare.com / agent123

## Quick Commands

```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod

# Tests
npm run test
npm run test:cov

# Linting
npm run lint
npm run lint:fix

# Format code
npm run format

# Docker
docker-compose up -d
docker-compose down
docker-compose logs -f
```

## Support

- 📚 Documentation: Check the docs folder
- 🐛 Issues: Open a GitHub issue
- 💬 Questions: Use GitHub Discussions
- 📧 Email: support@swiftrev.com

## Success! 🎉

You now have a fully functional **SwiftRev** platform running locally!

Visit http://localhost:3000/api/docs to explore all available endpoints.
