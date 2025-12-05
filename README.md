# SwiftRev Backend

**SwiftRev** - A complete, production-ready backend system for managing healthcare financial operations including patient management, billing, transactions, wallets, and comprehensive reporting.

## 🚀 Features

### Core Modules
- **Authentication & Authorization**: JWT-based auth with refresh tokens, 2FA support, and RBAC
- **User Management**: Admin, Finance, and Agent roles with granular permissions
- **Patient Management**: Complete patient records with demographics and wallet integration
- **Agent Management**: Agent directory with performance tracking and leaderboards
- **Bill Management**: Comprehensive billing system with status tracking and due dates
- **Transaction Management**: Multi-type transactions (cash, wallet, card, bank transfer) with refund support
- **Wallet System**: Patient wallets with balance management, top-up, and transaction history
- **Dashboard**: Real-time analytics with revenue trends and performance metrics
- **Reports**: Comprehensive reporting with CSV/Excel export capabilities
- **Audit Trail**: Complete activity logging for compliance and tracking
- **Notifications**: System-wide notification system for alerts and updates

### Technical Features
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Class-validator with DTO pattern
- **Documentation**: Complete Swagger/OpenAPI documentation
- **Security**: Helmet, CORS, bcrypt password hashing, JWT tokens
- **Logging**: Winston logger with file and console transports
- **Error Handling**: Centralized exception handling
- **Docker**: Full Docker and Docker Compose support
- **Testing**: Jest unit tests included

## 📋 Prerequisites

- Node.js >= 18.x
- MongoDB >= 7.0
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd swiftrev-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Configuration**
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/healthcare_financial_db
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
```

4. **Start MongoDB**
```bash
# Using Docker
docker-compose up -d mongodb

# Or use local MongoDB installation
mongod
```

5. **Run the application**
```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod
```

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)
```bash
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Backend API on port 3000

### Build Docker Image
```bash
docker build -t healthcare-backend .
```

## 📚 API Documentation

Once the application is running, access the Swagger documentation at:
```
http://localhost:3000/api/docs
```

## 🔑 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/logout` - Logout
- `POST /api/v1/auth/refresh` - Refresh access token
- `GET /api/v1/auth/2fa/enable` - Enable 2FA
- `POST /api/v1/auth/2fa/verify` - Verify 2FA
- `GET /api/v1/auth/me` - Get current user

### Dashboard
- `GET /api/v1/dashboard/stats` - Get statistics (daily/monthly/yearly)
- `GET /api/v1/dashboard/revenue-trends` - Revenue trends
- `GET /api/v1/dashboard/revenue-by-department` - Revenue by department
- `GET /api/v1/dashboard/agent-leaderboard` - Agent performance leaderboard
- `GET /api/v1/dashboard/overview` - Dashboard overview

### Patients
- `POST /api/v1/patients` - Create patient
- `GET /api/v1/patients` - Get all patients (paginated)
- `GET /api/v1/patients/search` - Search patients
- `GET /api/v1/patients/:id` - Get patient by ID
- `PATCH /api/v1/patients/:id` - Update patient
- `DELETE /api/v1/patients/:id` - Delete patient

### Agents
- `POST /api/v1/agents` - Create agent
- `GET /api/v1/agents` - Get all agents (paginated)
- `GET /api/v1/agents/leaderboard` - Get leaderboard
- `GET /api/v1/agents/:id` - Get agent by ID
- `PATCH /api/v1/agents/:id` - Update agent
- `DELETE /api/v1/agents/:id` - Delete agent

### Bills
- `POST /api/v1/bills` - Create bill
- `GET /api/v1/bills` - Get all bills (paginated)
- `GET /api/v1/bills/search` - Search bills
- `GET /api/v1/bills/overdue` - Get overdue bills
- `GET /api/v1/bills/:id` - Get bill by ID
- `PATCH /api/v1/bills/:id` - Update bill
- `DELETE /api/v1/bills/:id` - Delete bill

### Transactions
- `POST /api/v1/transactions` - Create transaction
- `POST /api/v1/transactions/:id/refund` - Refund transaction
- `GET /api/v1/transactions` - Get all transactions (paginated)
- `GET /api/v1/transactions/search` - Search transactions
- `GET /api/v1/transactions/:id` - Get transaction by ID

### Wallets
- `GET /api/v1/wallets/patient/:patientId` - Get wallet by patient
- `POST /api/v1/wallets/topup` - Top up wallet
- `GET /api/v1/wallets/patient/:patientId/history` - Get wallet history
- `GET /api/v1/wallets/low-balance` - Get low balance wallets

### Reports
- `GET /api/v1/reports/revenue` - Revenue report
- `GET /api/v1/reports/agent` - Agent performance report
- `GET /api/v1/reports/general` - General report
- `GET /api/v1/reports/revenue-summary` - Revenue summary
- `GET /api/v1/reports/revenue-unit-summary` - Revenue by unit
- `GET /api/v1/reports/export/csv` - Export as CSV
- `GET /api/v1/reports/export/excel` - Export as Excel

### Audit
- `GET /api/v1/audit` - Get all audit logs
- `GET /api/v1/audit/user/:userId` - Get user audit logs
- `GET /api/v1/audit/resource/:resource/:resourceId` - Get resource audit logs

### Notifications
- `GET /api/v1/notifications` - Get notifications
- `GET /api/v1/notifications/unread-count` - Get unread count
- `PATCH /api/v1/notifications/:id/read` - Mark as read

## 🧪 Testing

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# E2E tests
npm run test:e2e
```

## 🏗️ Project Structure

```
swiftrev-backend/
├── src/
│   ├── common/              # Shared utilities, guards, decorators
│   │   ├── decorators/
│   │   ├── dto/
│   │   ├── filters/
│   │   ├── guards/
│   │   └── utils/
│   ├── modules/             # Feature modules
│   │   ├── auth/
│   │   ├── users/
│   │   ├── patients/
│   │   ├── agents/
│   │   ├── bills/
│   │   ├── transactions/
│   │   ├── wallets/
│   │   ├── dashboard/
│   │   ├── reports/
│   │   ├── audit/
│   │   └── notifications/
│   ├── schemas/             # MongoDB schemas
│   ├── app.module.ts
│   └── main.ts
├── test/                    # Test files
├── logs/                    # Application logs
├── .env.example
├── docker-compose.yml
├── Dockerfile
├── package.json
└── README.md
```

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Refresh Tokens**: Long-lived refresh tokens with rotation
- **Password Hashing**: Bcrypt with configurable rounds
- **2FA Support**: TOTP-based two-factor authentication
- **RBAC**: Role-based access control (Admin, Finance, Agent)
- **Helmet**: Security headers
- **CORS**: Configurable CORS policy
- **Input Validation**: DTO validation with class-validator
- **Audit Trail**: Complete activity logging

## 📊 Database Schema

### Collections
- **users**: User accounts with roles
- **patients**: Patient records and demographics
- **agents**: Agent profiles and performance stats
- **bills**: Billing records
- **transactions**: Payment transactions
- **wallets**: Patient wallet balances and history
- **auditlogs**: System audit trail
- **notifications**: System notifications

## 🚦 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment | development |
| PORT | Server port | 3000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/healthcare_financial_db |
| JWT_SECRET | JWT secret key | - |
| JWT_EXPIRATION | JWT expiration time | 15m |
| JWT_REFRESH_SECRET | Refresh token secret | - |
| JWT_REFRESH_EXPIRATION | Refresh token expiration | 7d |
| BCRYPT_ROUNDS | Bcrypt hashing rounds | 10 |
| CORS_ORIGIN | CORS allowed origin | http://localhost:3001 |

## 📝 License

MIT

## 👥 Support

For support, email support@swiftrev.com or open an issue in the repository.
