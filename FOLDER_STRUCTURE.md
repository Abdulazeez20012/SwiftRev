# Project Folder Structure

```
swiftrev-backend/
│
├── src/                                    # Source code
│   ├── common/                            # Shared utilities
│   │   ├── decorators/                    # Custom decorators
│   │   │   ├── current-user.decorator.ts
│   │   │   ├── public.decorator.ts
│   │   │   └── roles.decorator.ts
│   │   ├── dto/                           # Common DTOs
│   │   │   ├── date-range.dto.ts
│   │   │   └── pagination.dto.ts
│   │   ├── filters/                       # Exception filters
│   │   │   └── http-exception.filter.ts
│   │   ├── guards/                        # Auth guards
│   │   │   ├── jwt-auth.guard.ts
│   │   │   └── roles.guard.ts
│   │   └── utils/                         # Utility functions
│   │       └── id-generator.util.ts
│   │
│   ├── modules/                           # Feature modules
│   │   ├── auth/                          # Authentication
│   │   │   ├── dto/
│   │   │   │   ├── login.dto.ts
│   │   │   │   ├── register.dto.ts
│   │   │   │   ├── refresh-token.dto.ts
│   │   │   │   └── verify-2fa.dto.ts
│   │   │   ├── strategies/
│   │   │   │   ├── jwt.strategy.ts
│   │   │   │   └── local.strategy.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.service.spec.ts
│   │   │   └── auth.module.ts
│   │   │
│   │   ├── users/                         # User management
│   │   │   ├── dto/
│   │   │   │   ├── create-user.dto.ts
│   │   │   │   └── update-user.dto.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   └── users.module.ts
│   │   │
│   │   ├── patients/                      # Patient management
│   │   │   ├── dto/
│   │   │   │   ├── create-patient.dto.ts
│   │   │   │   ├── update-patient.dto.ts
│   │   │   │   └── search-patient.dto.ts
│   │   │   ├── patients.controller.ts
│   │   │   ├── patients.service.ts
│   │   │   ├── patients.service.spec.ts
│   │   │   └── patients.module.ts
│   │   │
│   │   ├── agents/                        # Agent management
│   │   │   ├── dto/
│   │   │   │   ├── create-agent.dto.ts
│   │   │   │   └── update-agent.dto.ts
│   │   │   ├── agents.controller.ts
│   │   │   ├── agents.service.ts
│   │   │   └── agents.module.ts
│   │   │
│   │   ├── bills/                         # Bill management
│   │   │   ├── dto/
│   │   │   │   ├── create-bill.dto.ts
│   │   │   │   ├── update-bill.dto.ts
│   │   │   │   └── search-bill.dto.ts
│   │   │   ├── bills.controller.ts
│   │   │   ├── bills.service.ts
│   │   │   └── bills.module.ts
│   │   │
│   │   ├── transactions/                  # Transaction processing
│   │   │   ├── dto/
│   │   │   │   ├── create-transaction.dto.ts
│   │   │   │   └── search-transaction.dto.ts
│   │   │   ├── transactions.controller.ts
│   │   │   ├── transactions.service.ts
│   │   │   ├── transactions.service.spec.ts
│   │   │   └── transactions.module.ts
│   │   │
│   │   ├── wallets/                       # Wallet management
│   │   │   ├── dto/
│   │   │   │   ├── create-wallet.dto.ts
│   │   │   │   └── topup-wallet.dto.ts
│   │   │   ├── wallets.controller.ts
│   │   │   ├── wallets.service.ts
│   │   │   └── wallets.module.ts
│   │   │
│   │   ├── dashboard/                     # Dashboard analytics
│   │   │   ├── dashboard.controller.ts
│   │   │   ├── dashboard.service.ts
│   │   │   └── dashboard.module.ts
│   │   │
│   │   ├── reports/                       # Reporting
│   │   │   ├── reports.controller.ts
│   │   │   ├── reports.service.ts
│   │   │   └── reports.module.ts
│   │   │
│   │   ├── audit/                         # Audit logging
│   │   │   ├── audit.controller.ts
│   │   │   ├── audit.service.ts
│   │   │   └── audit.module.ts
│   │   │
│   │   └── notifications/                 # Notifications
│   │       ├── notifications.controller.ts
│   │       ├── notifications.service.ts
│   │       └── notifications.module.ts
│   │
│   ├── schemas/                           # MongoDB schemas
│   │   ├── user.schema.ts
│   │   ├── patient.schema.ts
│   │   ├── agent.schema.ts
│   │   ├── bill.schema.ts
│   │   ├── transaction.schema.ts
│   │   ├── wallet.schema.ts
│   │   ├── audit-log.schema.ts
│   │   └── notification.schema.ts
│   │
│   ├── app.module.ts                      # Root module
│   └── main.ts                            # Application entry point
│
├── scripts/                               # Utility scripts
│   └── seed-database.ts                   # Database seeding
│
├── test/                                  # Test files
│   └── jest-e2e.json                      # E2E test config
│
├── logs/                                  # Application logs
│   ├── error.log                          # Error logs
│   └── combined.log                       # All logs
│
├── temp/                                  # Temporary files
│   └── exports/                           # Export files
│
├── node_modules/                          # Dependencies
│
├── dist/                                  # Compiled output
│
├── coverage/                              # Test coverage
│
├── .env                                   # Environment variables (not in git)
├── .env.example                           # Environment template
├── .gitignore                             # Git ignore rules
├── .dockerignore                          # Docker ignore rules
├── .eslintrc.js                           # ESLint configuration
├── .prettierrc                            # Prettier configuration
│
├── package.json                           # Dependencies and scripts
├── package-lock.json                      # Locked dependencies
├── tsconfig.json                          # TypeScript configuration
├── nest-cli.json                          # NestJS CLI configuration
│
├── Dockerfile                             # Docker image definition
├── docker-compose.yml                     # Docker Compose configuration
│
├── README.md                              # Main documentation
├── QUICKSTART.md                          # Quick start guide
├── API_TESTING.md                         # API testing guide
├── DEPLOYMENT.md                          # Deployment guide
├── ARCHITECTURE.md                        # Architecture documentation
├── CONTRIBUTING.md                        # Contribution guidelines
├── CHANGELOG.md                           # Version history
├── LICENSE                                # MIT license
├── PROJECT_SUMMARY.md                     # Project summary
└── FOLDER_STRUCTURE.md                    # This file
```

## File Count by Category

### Source Code
- **Controllers**: 11 files
- **Services**: 11 files
- **Modules**: 11 files
- **Schemas**: 8 files
- **DTOs**: 30+ files
- **Guards**: 2 files
- **Decorators**: 3 files
- **Strategies**: 2 files
- **Filters**: 1 file
- **Utils**: 1 file

### Configuration
- **Environment**: 2 files (.env.example, .env)
- **TypeScript**: 1 file (tsconfig.json)
- **NestJS**: 1 file (nest-cli.json)
- **Docker**: 2 files (Dockerfile, docker-compose.yml)
- **Linting**: 2 files (.eslintrc.js, .prettierrc)
- **Git**: 2 files (.gitignore, .dockerignore)

### Documentation
- **Main Docs**: 9 markdown files
- **API Docs**: Swagger/OpenAPI (auto-generated)

### Testing
- **Unit Tests**: 3 spec files
- **Test Config**: 1 file (jest-e2e.json)

### Scripts
- **Database Seed**: 1 file

## Module Dependencies

```
app.module
├── config.module (global)
├── mongoose.module (global)
├── winston.module (global)
├── auth.module
│   ├── users.module
│   └── audit.module
├── users.module
├── patients.module
│   ├── wallets.module
│   └── audit.module
├── agents.module
│   └── audit.module
├── bills.module
│   └── audit.module
├── transactions.module
│   ├── bills.module
│   ├── wallets.module
│   ├── agents.module
│   ├── notifications.module
│   └── audit.module
├── wallets.module
│   ├── notifications.module
│   └── audit.module
├── dashboard.module
│   ├── transactions.module
│   ├── bills.module
│   └── agents.module
├── reports.module
│   ├── transactions.module
│   ├── bills.module
│   ├── agents.module
│   └── wallets.module
├── audit.module
└── notifications.module
```

## Key Directories Explained

### `/src`
Main application source code. Contains all business logic, controllers, services, and schemas.

### `/src/common`
Shared utilities used across multiple modules. Includes guards, decorators, filters, and common DTOs.

### `/src/modules`
Feature modules organized by domain. Each module is self-contained with its own controllers, services, and DTOs.

### `/src/schemas`
MongoDB schema definitions using Mongoose. Defines the data structure and validation rules.

### `/scripts`
Utility scripts for database seeding, migrations, and other maintenance tasks.

### `/test`
Test files and test configuration. Includes unit tests and E2E tests.

### `/logs`
Application logs generated by Winston. Includes error logs and combined logs.

### `/temp`
Temporary files including exported reports (CSV, Excel).

### `/dist`
Compiled JavaScript output from TypeScript. Generated by `npm run build`.

### `/coverage`
Test coverage reports generated by Jest. Generated by `npm run test:cov`.

## Important Files

### Configuration Files
- **package.json**: Project dependencies and scripts
- **tsconfig.json**: TypeScript compiler options
- **nest-cli.json**: NestJS CLI configuration
- **.env**: Environment variables (not in git)
- **.env.example**: Environment variables template

### Entry Points
- **src/main.ts**: Application bootstrap
- **src/app.module.ts**: Root module

### Docker Files
- **Dockerfile**: Production container image
- **docker-compose.yml**: Multi-container orchestration

### Documentation
- **README.md**: Main project documentation
- **API_TESTING.md**: API testing examples
- **DEPLOYMENT.md**: Production deployment guide

## File Naming Conventions

- **Controllers**: `*.controller.ts`
- **Services**: `*.service.ts`
- **Modules**: `*.module.ts`
- **DTOs**: `*.dto.ts`
- **Schemas**: `*.schema.ts`
- **Guards**: `*.guard.ts`
- **Decorators**: `*.decorator.ts`
- **Strategies**: `*.strategy.ts`
- **Filters**: `*.filter.ts`
- **Tests**: `*.spec.ts`
- **E2E Tests**: `*.e2e-spec.ts`

## Generated Directories

These directories are generated and should not be committed to git:

- `/node_modules` - NPM dependencies
- `/dist` - Compiled output
- `/coverage` - Test coverage reports
- `/logs` - Application logs
- `/temp` - Temporary files
- `.env` - Environment variables

## Total Project Size

- **Source Files**: 100+ files
- **Lines of Code**: 5,000+ lines
- **Documentation**: 9 markdown files
- **Total Size**: ~50 MB (with node_modules)
- **Compiled Size**: ~5 MB (dist folder)
- **Docker Image**: ~200 MB
