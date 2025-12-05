// import apiClient from './client';
import type { AuditLog, AuditLogListResponse } from '../types/audit.types';

export const getAuditLogs = async (page = 1, limit = 10, _search = ''): Promise<AuditLogListResponse> => {
    // Mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            const actions = ['LOGIN', 'LOGOUT', 'CREATE_PATIENT', 'UPDATE_BILL', 'DELETE_TRANSACTION'];
            const resources = ['AUTH', 'PATIENT', 'BILL', 'TRANSACTION', 'REPORT'];

            const mockLogs: AuditLog[] = Array.from({ length: limit }, (_, i) => ({
                id: `${(page - 1) * limit + i + 1}`,
                auditId: `AUD-${(page - 1) * limit + i + 10001}`,
                userId: `USR-${Math.floor(Math.random() * 10) + 1}`,
                userName: `User ${Math.floor(Math.random() * 10) + 1}`,
                action: actions[Math.floor(Math.random() * actions.length)],
                resource: resources[Math.floor(Math.random() * resources.length)],
                details: 'Performed operation successfully',
                ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`,
                timestamp: new Date(Date.now() - Math.floor(Math.random() * 86400000 * 7)).toISOString(),
                status: Math.random() > 0.05 ? 'success' : 'failure'
            }));

            resolve({
                data: mockLogs,
                total: 200,
                page,
                limit
            });
        }, 500);
    });
};
