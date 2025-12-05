# System Architecture

## Overview

**SwiftRev** is built using a modular, scalable architecture following NestJS best practices and clean architecture principles.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  (Web App, Mobile App, Third-party Integrations)            │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTPS/REST
                     │
┌────────────────────▼────────────────────────────────────────┐
│                    API Gateway Layer                         │
│  - Nginx/Load Balancer                                      │
│  - SSL Termination                                          │
│  - Rate Limiting                                            │
└────────────────────┬────────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────────┐
│                  Application Layer                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              NestJS Backend                          │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │  Controllers (HTTP Endpoints)                  │ │  │
│  │  └────────────┬───────────────────────────────────┘ │  │
│  │               │                                       │  │
│  │  ┌────────────▼───────────────────────────────────┐ │  │
│  │  │  Services (Business Logic)                     │ │  │
│  │  │  - Auth, Users, Patients, Agents              │ │  │
│  │  │  - Bills, Transactions, Wallets               │ │  │
│  │  │  - Dashboard, Reports, Audit                  │ │  │
│  │  └────────────┬───────────────────────────────────┘ │  │
│  │               │                                       │  │
│  │  ┌────────────▼───────────────────────────────────┐ │  │
│  │  │  Repositories (Data Access)                    │ │  │
│  │  └────────────┬───────────────────────────────────┘ │  │
│  └───────────────┼───────────────────────────────────── │  │
└──────────────────┼─────────────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────────────┐
│                  Data Layer                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  MongoDB Database                                    │  │
│  │  - Users, Patients, Agents                          │  │
│  │  - Bills, Transactions, Wallets                     │  │
│  │  - Audit Logs, Notifications                        │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Backend Framework
- **NestJS**: Progressive Node.js framework
- **TypeScript**: Type-safe development
- **Express**: HTTP server

### Database
- **MongoDB**: NoSQL document database
- **Mongoose**: ODM for MongoDB

### Authentication & Security
- **JWT**: JSON Web Tokens for authentication
- **Passport**: Authentication middleware
- **Bcrypt**: Password hashing
- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing

### Validation & Documentation
- **Class-validator**: DTO validation
- **Class-transformer**: Object transformation
- **Swagger**: API documentation

### Logging & Monitoring
- **Winston**: Logging library
- **Morgan**: HTTP request logger

### Testing
- **Jest**: Testing framework
- **Supertest**: HTTP assertions

## Module Architecture

### Core Modules

#### 1. Auth Module
- **Purpose**: Authentication and authorization
- **Components**:
  - JWT Strategy
  - Local Strategy
  - Auth Guards
  - 2FA Support
- **Dependencies**: Users Module, Audit Module

#### 2. Users Module
- **Purpose**: User management
- **Components**:
  - User CRUD operations
  - Role management
  - Profile management
- **Dependencies**: None (base module)

#### 3. Patients Module
- **Purpose**: Patient record management
- **Components**:
  - Patient CRUD
  - Demographics
  - Search functionality
- **Dependencies**: Wallets Module, Audit Module

#### 4. Agents Module
- **Purpose**: Agent management and performance tracking
- **Components**:
  - Agent CRUD
  - Performance statistics
  - Leaderboard
- **Dependencies**: Users Module, Audit Module

#### 5. Bills Module
- **Purpose**: Billing management
- **Components**:
  - Bill CRUD
  - Payment tracking
  - Overdue detection
- **Dependencies**: Patients Module, Agents Module, Audit Module

#### 6. Transactions Module
- **Purpose**: Payment transaction processing
- **Components**:
  - Transaction creation
  - Refund processing
  - Multi-type payments
- **Dependencies**: Bills, Wallets, Agents, Notifications Modules

#### 7. Wallets Module
- **Purpose**: Patient wallet management
- **Components**:
  - Balance management
  - Top-up functionality
  - Transaction history
  - Low balance alerts
- **Dependencies**: Notifications Module, Audit Module

#### 8. Dashboard Module
- **Purpose**: Analytics and statistics
- **Components**:
  - Revenue statistics
  - Trends analysis
  - Department breakdown
  - Agent leaderboard
- **Dependencies**: Transactions, Bills, Agents Modules

#### 9. Reports Module
- **Purpose**: Report generation and export
- **Components**:
  - Revenue reports
  - Agent reports
  - CSV/Excel export
- **Dependencies**: Transactions, Bills, Agents, Wallets Modules

#### 10. Audit Module
- **Purpose**: Activity logging and compliance
- **Components**:
  - Action logging
  - User activity tracking
  - Resource change tracking
- **Dependencies**: None (base module)

#### 11. Notifications Module
- **Purpose**: System notifications
- **Components**:
  - Notification creation
  - Alert management
  - Read/unread tracking
- **Dependencies**: None (base module)

## Data Flow

### Transaction Processing Flow
```
1. Client Request → Controller
2. Controller → Validation (DTOs)
3. Controller → Service (Business Logic)
4. Service → Multiple Operations:
   a. Wallet Service (if wallet payment)
   b. Bill Service (update payment)
   c. Agent Service (update stats)
   d. Notification Service (if errors)
5. Service → Repository (Database)
6. Repository → MongoDB
7. Response ← Controller ← Service
```

### Authentication Flow
```
1. Login Request → Auth Controller
2. Validate Credentials → Users Service
3. Generate JWT Tokens → JWT Service
4. Store Refresh Token → Users Service
5. Log Activity → Audit Service
6. Return Tokens → Client
7. Subsequent Requests → JWT Guard → Validate Token
```

## Security Architecture

### Authentication Layers
1. **JWT Guard**: Validates access tokens
2. **Roles Guard**: Checks user permissions
3. **2FA**: Optional two-factor authentication

### Data Protection
- Password hashing with bcrypt
- JWT token encryption
- Refresh token rotation
- Secure HTTP headers (Helmet)
- CORS policy enforcement

### Audit Trail
- All actions logged
- User identification
- Timestamp tracking
- IP address recording
- Change tracking (old/new values)

## Scalability Considerations

### Horizontal Scaling
- Stateless application design
- JWT tokens (no session storage)
- MongoDB replica sets
- Load balancer ready

### Vertical Scaling
- Efficient database queries
- Indexed collections
- Pagination on all lists
- Aggregation pipelines

### Caching Strategy (Future Enhancement)
- Redis for session management
- Query result caching
- API response caching

## Database Design

### Collections

#### users
- Authentication and authorization
- Role-based access control
- 2FA settings

#### patients
- Patient demographics
- Wallet reference
- Search indexes

#### agents
- Agent profiles
- Performance statistics
- Assignment history

#### bills
- Billing information
- Payment tracking
- Status management

#### transactions
- Payment records
- Refund tracking
- Sync status

#### wallets
- Balance management
- Transaction history
- Low balance alerts

#### auditlogs
- Activity tracking
- Compliance logging
- Change history

#### notifications
- System alerts
- User notifications
- Read status

### Indexes
- Unique indexes on IDs and emails
- Compound indexes for search
- Date indexes for time-based queries
- Performance-optimized queries

## API Design Principles

### RESTful Design
- Resource-based URLs
- HTTP methods (GET, POST, PATCH, DELETE)
- Status codes (200, 201, 400, 401, 404, 500)
- JSON request/response

### Pagination
- Page-based pagination
- Configurable page size
- Total count in response
- Default limits

### Error Handling
- Centralized exception filter
- Consistent error format
- Detailed error messages
- Stack traces in development

### Validation
- DTO-based validation
- Class-validator decorators
- Automatic transformation
- Whitelist unknown properties

## Deployment Architecture

### Development
```
Local Machine
├── Node.js Application
├── MongoDB (Docker or Local)
└── Development Tools
```

### Production
```
Cloud Infrastructure
├── Load Balancer
├── Application Servers (Multiple Instances)
│   └── Docker Containers
├── MongoDB Cluster (Replica Set)
├── Backup Storage
└── Monitoring & Logging
```

## Monitoring & Observability

### Logging
- Winston logger
- File-based logs
- Console output
- Log rotation

### Metrics (Future Enhancement)
- Request rate
- Response time
- Error rate
- Database performance

### Health Checks
- Database connectivity
- Application status
- Memory usage
- CPU usage

## Future Enhancements

1. **Microservices**: Split into independent services
2. **Message Queue**: RabbitMQ/Kafka for async processing
3. **Caching**: Redis for performance
4. **Real-time**: WebSocket for live updates
5. **GraphQL**: Alternative API interface
6. **Event Sourcing**: Complete audit trail
7. **CQRS**: Separate read/write models
8. **API Gateway**: Kong/AWS API Gateway
9. **Service Mesh**: Istio for microservices
10. **Observability**: Prometheus, Grafana, ELK stack
