import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

// Lazy load pages
// Auth
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Dashboard
import Dashboard from '../pages/dashboard/Dashboard';

// Patients
import PatientsList from '../pages/patients/PatientsList';

// Agents
import AgentsList from '../pages/agents/AgentsList';

// Bills
import BillsList from '../pages/bills/BillsList';

// Transactions
import TransactionsList from '../pages/transactions/TransactionsList';

// Wallets
import WalletsList from '../pages/wallets/WalletsList';

// Reports
import ReportsDashboard from '../pages/reports/ReportsDashboard';

// Audit
import AuditLogs from '../pages/audit/AuditLogs';

// Layout
import { LayoutWrapper as Layout } from '../components/layout/LayoutWrapper';

export const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
                <Route element={<Layout />}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/patients" element={<PatientsList />} />
                    <Route path="/agents" element={<AgentsList />} />
                    <Route path="/bills" element={<BillsList />} />
                    <Route path="/transactions" element={<TransactionsList />} />
                    <Route path="/wallets" element={<WalletsList />} />
                    <Route path="/reports" element={<ReportsDashboard />} />
                    <Route path="/audit" element={<AuditLogs />} />

                    {/* Placeholder routes for upcoming modules */}
                    <Route path="/notifications" element={<div>Notifications Module</div>} />
                </Route>
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};
