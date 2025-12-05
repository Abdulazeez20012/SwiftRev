# API Testing Guide

## Getting Started

### Base URL
```
http://localhost:3000/api/v1
```

### Swagger Documentation
```
http://localhost:3000/api/docs
```

## Authentication Flow

### 1. Register a New User
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@healthcare.com",
  "phone": "+1234567890",
  "password": "password123",
  "role": "admin"
}
```

### 2. Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "admin@healthcare.com",
  "password": "password123"
}
```

Response:
```json
{
  "user": {
    "id": "...",
    "name": "Admin User",
    "email": "admin@healthcare.com",
    "role": "admin"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Use Access Token
Add to all subsequent requests:
```
Authorization: Bearer <accessToken>
```

## Complete Testing Workflow

### Step 1: Create a Patient
```bash
POST /patients
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "+1234567890",
  "email": "john@example.com",
  "demographics": {
    "dateOfBirth": "1990-01-01",
    "gender": "Male",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  }
}
```

Response includes patient ID and wallet ID.

### Step 2: Create an Agent
```bash
POST /agents
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "<user-id-from-login>",
  "name": "Agent Smith",
  "email": "agent@healthcare.com",
  "phone": "+1234567891",
  "department": "Cardiology"
}
```

### Step 3: Top Up Patient Wallet
```bash
POST /wallets/topup
Authorization: Bearer <token>
Content-Type: application/json

{
  "patientId": "<patient-id>",
  "amount": 1000,
  "description": "Initial top-up"
}
```

### Step 4: Create a Bill
```bash
POST /bills
Authorization: Bearer <token>
Content-Type: application/json

{
  "patient": "<patient-id>",
  "agent": "<agent-id>",
  "amount": 500,
  "department": "Cardiology",
  "serviceDescription": "Consultation and ECG",
  "dueDate": "2024-12-31"
}
```

### Step 5: Create a Transaction (Payment)
```bash
POST /transactions
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "wallet",
  "bill": "<bill-id>",
  "patient": "<patient-id>",
  "agent": "<agent-id>",
  "amount": 500,
  "paymentMethod": "Wallet",
  "notes": "Full payment"
}
```

### Step 6: Check Dashboard Stats
```bash
GET /dashboard/stats?period=monthly
Authorization: Bearer <token>
```

### Step 7: View Agent Leaderboard
```bash
GET /dashboard/agent-leaderboard?limit=10
Authorization: Bearer <token>
```

### Step 8: Generate Revenue Report
```bash
GET /reports/revenue?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>
```

### Step 9: Export Report to CSV
```bash
GET /reports/export/csv?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>
```

### Step 10: Export Report to Excel
```bash
GET /reports/export/excel?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>
```

## Search and Filter Examples

### Search Patients
```bash
GET /patients/search?name=John&page=1&limit=10
Authorization: Bearer <token>
```

### Search Bills
```bash
GET /bills/search?status=pending&billNumber=BILL-123
Authorization: Bearer <token>
```

### Search Transactions
```bash
GET /transactions/search?type=wallet&status=completed&startDate=2024-01-01
Authorization: Bearer <token>
```

## Advanced Features

### Enable 2FA
```bash
GET /auth/2fa/enable
Authorization: Bearer <token>
```

Response includes QR code for authenticator app.

### Verify 2FA
```bash
POST /auth/2fa/verify
Authorization: Bearer <token>
Content-Type: application/json

{
  "token": "123456"
}
```

### Refund Transaction
```bash
POST /transactions/<transaction-id>/refund
Authorization: Bearer <token>
```

### Get Overdue Bills
```bash
GET /bills/overdue
Authorization: Bearer <token>
```

### Get Low Balance Wallets
```bash
GET /wallets/low-balance
Authorization: Bearer <token>
```

### View Audit Logs
```bash
GET /audit?page=1&limit=20
Authorization: Bearer <token>
```

### Get Notifications
```bash
GET /notifications
Authorization: Bearer <token>
```

## Postman Collection

Import this collection into Postman for easy testing:

1. Create a new collection named "SwiftRev API"
2. Add environment variables:
   - `baseUrl`: http://localhost:3000/api/v1
   - `token`: (will be set after login)
3. Add pre-request script to collection:
```javascript
pm.request.headers.add({
    key: 'Authorization',
    value: 'Bearer ' + pm.environment.get('token')
});
```

## cURL Examples

### Login
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@healthcare.com",
    "password": "password123"
  }'
```

### Create Patient
```bash
curl -X POST http://localhost:3000/api/v1/patients \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "phone": "+1234567890",
    "email": "john@example.com"
  }'
```

### Get Dashboard Stats
```bash
curl -X GET "http://localhost:3000/api/v1/dashboard/stats?period=monthly" \
  -H "Authorization: Bearer <token>"
```

## Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    "email must be an email"
  ]
}
```

### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "statusCode": 403,
  "message": "Forbidden resource"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Patient not found"
}
```

### 500 Internal Server Error
```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```

## Pagination

All list endpoints support pagination:
```
GET /patients?page=1&limit=10
```

Response format:
```json
{
  "data": [...],
  "total": 100,
  "page": 1,
  "limit": 10,
  "totalPages": 10
}
```

## Rate Limiting

Currently not implemented. Consider adding rate limiting for production:
- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user

## Testing Checklist

- [ ] User registration and login
- [ ] JWT token refresh
- [ ] 2FA enable and verify
- [ ] Create patient with wallet
- [ ] Create agent
- [ ] Create bill
- [ ] Process payment (cash, wallet, card)
- [ ] Refund transaction
- [ ] Top up wallet
- [ ] Search patients, bills, transactions
- [ ] View dashboard statistics
- [ ] Generate reports
- [ ] Export to CSV/Excel
- [ ] View audit logs
- [ ] Receive notifications
- [ ] Test RBAC (admin, finance, agent roles)
- [ ] Test pagination on all list endpoints
- [ ] Test error handling
- [ ] Test overdue bills notification
- [ ] Test low balance alerts

## Performance Testing

Use tools like Apache Bench or Artillery:

```bash
# Apache Bench - 1000 requests, 10 concurrent
ab -n 1000 -c 10 -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/v1/dashboard/stats

# Artillery
artillery quick --count 10 --num 100 \
  http://localhost:3000/api/v1/dashboard/stats
```

## Security Testing

- Test SQL injection (should be prevented by MongoDB)
- Test XSS attacks (should be sanitized)
- Test authentication bypass
- Test authorization bypass
- Test rate limiting
- Test CORS policy
- Test password strength requirements
