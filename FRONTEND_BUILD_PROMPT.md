# SwiftRev - Frontend Development Prompt

## Project Overview
Build a complete global standard ui/ux insight from apple, awwwards , dribbble, mercedes and more , production-ready frontend application for **SwiftRev**, a comprehensive Healthcare Financial Operations Platform. This system manages healthcare financial operations including patient management, billing, transactions, wallets, and financial reporting.

## Backend API Information
- **Base URL**: `http://localhost:3000/api/v1`
- **API Documentation**: `http://localhost:3000/api/docs` (Swagger/OpenAPI)
- **Authentication**: JWT Bearer Token
- **Total Endpoints**: 58+ RESTful endpoints

## Technology Stack Requirements

### Core Framework
- **React 18+** with TypeScript
- **Vite** for build tooling (fast, modern)
- **React Router v6** for routing

### State Management
- **React Query (TanStack Query)** for server state
- **Zustand** or **Context API** for client state
- **React Hook Form** for form management

### UI Framework & Styling
- **Tailwind CSS** for styling
- **shadcn/ui** or **Material-UI (MUI)** for component library
- **Recharts** or **Chart.js** for data visualization
- **Lucide React** or **React Icons** for icons

### Additional Libraries
- **Axios** for API calls
- **date-fns** or **Day.js** for date handling
- **React Hot Toast** or **Sonner** for notifications
- **Zod** for validation
- **React Table (TanStack Table)** for data tables

## Application Structure

```
swiftrev-frontend/
├── public/
├── src/
│   ├── api/                    # API client and endpoints
│   │   ├── client.ts          # Axios instance with interceptors
│   │   ├── auth.api.ts
│   │   ├── patients.api.ts
│   │   ├── agents.api.ts
│   │   ├── bills.api.ts
│   │   ├── transactions.api.ts
│   │   ├── wallets.api.ts
│   │   ├── dashboard.api.ts
│   │   ├── reports.api.ts
│   │   ├── audit.api.ts
│   │   └── notifications.api.ts
│   ├── components/            # Reusable components
│   │   ├── ui/               # Base UI components
│   │   ├── layout/           # Layout components
│   │   ├── forms/            # Form components
│   │   ├── tables/           # Table components
│   │   └── charts/           # Chart components
│   ├── pages/                # Page components
│   │   ├── auth/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   └── TwoFactorAuth.tsx
│   │   ├── dashboard/
│   │   │   └── Dashboard.tsx
│   │   ├── patients/
│   │   │   ├── PatientsList.tsx
│   │   │   ├── PatientDetails.tsx
│   │   │   ├── CreatePatient.tsx
│   │   │   └── EditPatient.tsx
│   │   ├── agents/
│   │   │   ├── AgentsList.tsx
│   │   │   ├── AgentDetails.tsx
│   │   │   ├── CreateAgent.tsx
│   │   │   └── Leaderboard.tsx
│   │   ├── bills/
│   │   │   ├── BillsList.tsx
│   │   │   ├── BillDetails.tsx
│   │   │   ├── CreateBill.tsx
│   │   │   └── OverdueBills.tsx
│   │   ├── transactions/
│   │   │   ├── TransactionsList.tsx
│   │   │   ├── TransactionDetails.tsx
│   │   │   └── CreateTransaction.tsx
│   │   ├── wallets/
│   │   │   ├── WalletsList.tsx
│   │   │   ├── WalletDetails.tsx
│   │   │   ├── TopUpWallet.tsx
│   │   │   └── LowBalanceWallets.tsx
│   │   ├── reports/
│   │   │   ├── RevenueReport.tsx
│   │   │   ├── AgentReport.tsx
│   │   │   └── GeneralReport.tsx
│   │   ├── audit/
│   │   │   └── AuditLogs.tsx
│   │   └── notifications/
│   │       └── Notifications.tsx
│   ├── hooks/                # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── usePatients.ts
│   │   ├── useAgents.ts
│   │   ├── useBills.ts
│   │   ├── useTransactions.ts
│   │   ├── useWallets.ts
│   │   ├── useDashboard.ts
│   │   └── useNotifications.ts
│   ├── store/                # State management
│   │   ├── authStore.ts
│   │   └── notificationStore.ts
│   ├── types/                # TypeScript types
│   │   ├── auth.types.ts
│   │   ├── patient.types.ts
│   │   ├── agent.types.ts
│   │   ├── bill.types.ts
│   │   ├── transaction.types.ts
│   │   ├── wallet.types.ts
│   │   └── common.types.ts
│   ├── utils/                # Utility functions
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   └── constants.ts
│   ├── routes/               # Route configuration
│   │   ├── index.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── RoleBasedRoute.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Key Features to Implement

### 1. Authentication & Authorization
- **Login Page**: Email/password authentication
- **Registration Page**: New user registration
- **2FA Support**: QR code display and verification
- **Token Management**: Auto-refresh tokens, handle expiration
- **Role-Based Access**: Admin, Finance, Agent roles
- **Protected Routes**: Redirect unauthorized users
- **Logout**: Clear tokens and redirect

### 2. Dashboard (Landing Page After Login)
- **Statistics Cards**: 
  - Total Revenue (daily/monthly/yearly)
  - Total Transactions
  - Active Patients
  - Active Agents
- **Revenue Trends Chart**: Line/area chart showing revenue over time
- **Revenue by Department**: Pie or bar chart
- **Agent Leaderboard**: Top performing agents
- **Recent Transactions**: Latest 5-10 transactions
- **Period Selector**: Daily, Monthly, Yearly views

### 3. Patient Management
- **Patients List**: 
  - Paginated table with search
  - Columns: Patient ID, Name, Phone, Email, Wallet Balance, Actions
  - Search by name, phone, patient ID
  - Filter options
- **Patient Details**: 
  - Demographics information
  - Wallet balance and history
  - Associated bills
  - Transaction history
- **Create Patient**: Form with validation
- **Edit Patient**: Update patient information
- **Delete Patient**: Confirmation dialog

### 4. Agent Management
- **Agents List**: 
  - Paginated table
  - Columns: Agent ID, Name, Department, Total Collections, Performance, Actions
- **Agent Details**: 
  - Profile information
  - Performance statistics
  - Transaction history
  - Assigned bills
- **Leaderboard**: 
  - Ranking by collections
  - Performance metrics
  - Visual indicators
- **Create Agent**: Form with user selection
- **Edit Agent**: Update agent information

### 5. Bill Management
- **Bills List**: 
  - Paginated table
  - Columns: Bill Number, Patient, Amount, Status, Due Date, Actions
  - Filter by status (pending, paid, overdue, cancelled)
  - Search by bill number, patient name
- **Bill Details**: 
  - Complete bill information
  - Payment history
  - Associated transactions
- **Create Bill**: 
  - Patient selection
  - Agent assignment
  - Amount and description
  - Due date picker
- **Overdue Bills**: Separate view for overdue bills
- **Update Bill**: Edit bill details

### 6. Transaction Management
- **Transactions List**: 
  - Paginated table
  - Columns: Transaction ID, Type, Patient, Amount, Status, Date, Actions
  - Filter by type (cash, wallet, card, bank transfer, refund)
  - Filter by status (pending, completed, failed, refunded)
  - Date range filter
- **Transaction Details**: 
  - Complete transaction information
  - Related bill
  - Payment method
  - Refund option (if applicable)
- **Create Transaction**: 
  - Bill selection
  - Payment type selection
  - Amount validation
  - Payment method details
- **Refund Transaction**: Confirmation and processing

### 7. Wallet Management
- **Wallets List**: 
  - All patient wallets
  - Current balance
  - Low balance indicators
- **Wallet Details**: 
  - Balance information
  - Transaction history
  - Top-up history
- **Top Up Wallet**: 
  - Patient selection
  - Amount input
  - Description
  - Confirmation
- **Low Balance Wallets**: Alert view for wallets below threshold

### 8. Reports & Analytics
- **Revenue Report**: 
  - Date range selector
  - Total revenue
  - Breakdown by payment type
  - Breakdown by department
  - Export to CSV/Excel buttons
- **Agent Performance Report**: 
  - Agent selection
  - Date range
  - Collections summary
  - Transaction count
  - Export options
- **General Report**: 
  - Comprehensive statistics
  - Multiple filters
  - Export functionality
- **Export Functionality**: Download CSV and Excel files

### 9. Audit Logs
- **Audit List**: 
  - Paginated table
  - Columns: User, Action, Resource, Timestamp, IP Address, Details
  - Filter by user
  - Filter by action type
  - Date range filter
- **Audit Details**: Expandable rows showing old/new values

### 10. Notifications
- **Notification Center**: 
  - Dropdown or sidebar
  - Unread count badge
  - Mark as read functionality
  - Notification types (success, warning, error, info)
- **Real-time Updates**: Show new notifications
- **Notification List**: All notifications with pagination

## UI/UX Requirements

### Design Principles
- **Clean & Modern**: Professional healthcare aesthetic
- **Responsive**: Mobile, tablet, and desktop support
- **Accessible**: WCAG 2.1 AA compliance
- **Intuitive**: Easy navigation and clear CTAs
- **Fast**: Optimized performance, lazy loading

### Color Scheme (Suggested)
- **Primary**: Blue (#3B82F6) - Trust, healthcare
- **Secondary**: Green (#10B981) - Success, money
- **Accent**: Purple (#8B5CF6) - Premium
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Success**: Green (#10B981)
- **Neutral**: Gray scale

### Layout Components
- **Sidebar Navigation**: 
  - Dashboard
  - Patients
  - Agents
  - Bills
  - Transactions
  - Wallets
  - Reports
  - Audit Logs
  - Notifications
- **Top Bar**: 
  - Search (global)
  - Notifications icon with badge
  - User profile dropdown
  - Logout
- **Breadcrumbs**: Show current location
- **Page Headers**: Title, description, action buttons

### Common Components
- **Data Tables**: 
  - Sortable columns
  - Pagination
  - Search/filter
  - Row actions (view, edit, delete)
  - Bulk actions (optional)
- **Forms**: 
  - Validation feedback
  - Error messages
  - Loading states
  - Success confirmation
- **Modals/Dialogs**: 
  - Confirmation dialogs
  - Form modals
  - Detail views
- **Cards**: Statistics, summaries, quick actions
- **Charts**: Line, bar, pie, area charts
- **Badges**: Status indicators
- **Loading States**: Skeletons, spinners
- **Empty States**: Helpful messages and actions

## API Integration Details

### Authentication Flow
```typescript
// Login
POST /auth/login
Body: { email, password, twoFactorCode? }
Response: { user, accessToken, refreshToken }

// Store tokens in localStorage or secure cookie
// Add Authorization header to all requests: Bearer <accessToken>

// Refresh token when expired
POST /auth/refresh
Body: { refreshToken }
Response: { accessToken, refreshToken }
```

### API Endpoints by Module

#### Dashboard
- `GET /dashboard/stats?period=daily|monthly|yearly`
- `GET /dashboard/revenue-trends?startDate&endDate`
- `GET /dashboard/revenue-by-department`
- `GET /dashboard/agent-leaderboard?limit=10`
- `GET /dashboard/overview`

#### Patients
- `GET /patients?page=1&limit=10`
- `GET /patients/search?name=&phone=&patientId=`
- `GET /patients/:id`
- `POST /patients`
- `PATCH /patients/:id`
- `DELETE /patients/:id`

#### Agents
- `GET /agents?page=1&limit=10`
- `GET /agents/leaderboard`
- `GET /agents/:id`
- `POST /agents`
- `PATCH /agents/:id`
- `DELETE /agents/:id`

#### Bills
- `GET /bills?page=1&limit=10`
- `GET /bills/search?status=&billNumber=&patientName=`
- `GET /bills/overdue`
- `GET /bills/:id`
- `POST /bills`
- `PATCH /bills/:id`
- `DELETE /bills/:id`

#### Transactions
- `GET /transactions?page=1&limit=10`
- `GET /transactions/search?type=&status=&startDate=&endDate=`
- `GET /transactions/:id`
- `POST /transactions`
- `POST /transactions/:id/refund`

#### Wallets
- `GET /wallets/patient/:patientId`
- `POST /wallets/topup`
- `GET /wallets/patient/:patientId/history?page=1&limit=10`
- `GET /wallets/low-balance`

#### Reports
- `GET /reports/revenue?startDate=&endDate=`
- `GET /reports/agent?agentId=&startDate=&endDate=`
- `GET /reports/general?startDate=&endDate=`
- `GET /reports/export/csv?startDate=&endDate=`
- `GET /reports/export/excel?startDate=&endDate=`

#### Audit
- `GET /audit?page=1&limit=10`
- `GET /audit/user/:userId?page=1&limit=10`
- `GET /audit/resource/:resource/:resourceId`

#### Notifications
- `GET /notifications?page=1&limit=10`
- `GET /notifications/unread-count`
- `PATCH /notifications/:id/read`

## TypeScript Types (Examples)

```typescript
// User & Auth
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'finance' | 'agent';
  phone: string;
  isActive: boolean;
  twoFactorEnabled: boolean;
}

interface LoginRequest {
  email: string;
  password: string;
  twoFactorCode?: string;
}

interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Patient
interface Patient {
  _id: string;
  patientId: string;
  name: string;
  phone: string;
  email?: string;
  demographics?: {
    dateOfBirth?: string;
    gender?: string;
    address?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
  wallet: string;
  createdAt: string;
  updatedAt: string;
}

// Bill
interface Bill {
  _id: string;
  billNumber: string;
  patient: Patient | string;
  agent?: Agent | string;
  amount: number;
  amountPaid: number;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  department?: string;
  serviceDescription?: string;
  dueDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Transaction
interface Transaction {
  _id: string;
  transactionId: string;
  type: 'cash' | 'wallet' | 'card' | 'bank_transfer' | 'refund';
  bill: Bill | string;
  patient: Patient | string;
  agent?: Agent | string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod?: string;
  referenceNumber?: string;
  notes?: string;
  createdAt: string;
}

// Pagination
interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
```

## Implementation Guidelines

### 1. Setup & Configuration
```bash
# Create Vite + React + TypeScript project
npm create vite@latest swiftrev-frontend -- --template react-ts
cd swiftrev-frontend
npm install

# Install dependencies
npm install react-router-dom axios react-query zustand
npm install react-hook-form zod @hookform/resolvers
npm install tailwindcss postcss autoprefixer
npm install recharts lucide-react date-fns
npm install react-hot-toast

# Setup Tailwind
npx tailwindcss init -p
```

### 2. Environment Variables (.env)
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
VITE_APP_NAME=SwiftRev
```

### 3. Axios Setup (src/api/client.ts)
```typescript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Handle token refresh or redirect to login
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

### 4. React Query Setup (src/main.tsx)
```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Wrap App with QueryClientProvider
```

### 5. Protected Route Example
```typescript
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const ProtectedRoute = ({ children, roles }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }
  
  return children;
};
```

### 6. Custom Hook Example (usePatients)
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as patientsApi from '@/api/patients.api';

export const usePatients = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ['patients', page, limit],
    queryFn: () => patientsApi.getPatients(page, limit),
  });
};

export const useCreatePatient = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: patientsApi.createPatient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patients'] });
    },
  });
};
```

## Testing Requirements
- Unit tests for utility functions
- Integration tests for API calls
- Component tests for key features
- E2E tests for critical user flows

## Performance Optimization
- Code splitting with React.lazy()
- Image optimization
- Memoization (useMemo, useCallback)
- Virtual scrolling for large lists
- Debounced search inputs
- Optimistic updates

## Security Considerations
- XSS protection (sanitize inputs)
- CSRF protection
- Secure token storage
- Input validation
- Role-based access control
- Audit trail integration

## Deliverables

1. **Complete Source Code**: All components, pages, hooks, and utilities
2. **Package.json**: All dependencies configured
3. **Environment Configuration**: .env.example file
4. **README.md**: Setup instructions, features, and usage
5. **TypeScript Types**: Complete type definitions
6. **Responsive Design**: Mobile, tablet, desktop support
7. **Error Handling**: Comprehensive error boundaries and messages
8. **Loading States**: Skeletons and spinners
9. **Form Validation**: Client-side validation with error messages
10. **Documentation**: Code comments and component documentation

## Success Criteria
- ✅ All 11 modules fully functional
- ✅ Complete CRUD operations for all entities
- ✅ Authentication and authorization working
- ✅ Dashboard with real-time statistics
- ✅ Data visualization (charts and graphs)
- ✅ Search and filter functionality
- ✅ Pagination on all lists
- ✅ Export to CSV/Excel
- ✅ Responsive design
- ✅ Error handling and validation
- ✅ Loading states and empty states
- ✅ Role-based access control
- ✅ Clean, maintainable code
- ✅ TypeScript throughout
- ✅ Production-ready build

## Additional Notes
- Follow React best practices and hooks patterns
- Use functional components only (no class components)
- Implement proper error boundaries
- Add loading skeletons for better UX
- Include empty states with helpful messages
- Add confirmation dialogs for destructive actions
- Implement toast notifications for user feedback
- Use proper semantic HTML
- Ensure keyboard navigation support
- Add proper ARIA labels for accessibility

## Getting Started Command
```bash
# After generating the code, run:
npm install
npm run dev

# Build for production:
npm run build
npm run preview
```

---

**Build a complete, production-ready frontend that seamlessly integrates with the SwiftRev backend API. Focus on clean code, excellent UX, and comprehensive functionality.**
