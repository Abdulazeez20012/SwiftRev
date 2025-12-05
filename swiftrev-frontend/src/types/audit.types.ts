export interface AuditLog {
    id: string;
    auditId: string;
    userId: string;
    userName: string;
    action: string;
    resource: string;
    details: string;
    ipAddress: string;
    timestamp: string;
    status: 'success' | 'failure';
}

export interface AuditLogListResponse {
    data: AuditLog[];
    total: number;
    page: number;
    limit: number;
}
