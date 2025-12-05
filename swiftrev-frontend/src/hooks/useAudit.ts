import { useQuery } from '@tanstack/react-query';
import * as auditApi from '../api/audit.api';

export const useAuditLogs = (page = 1, limit = 10, search = '') => {
    return useQuery({
        queryKey: ['auditLogs', page, limit, search],
        queryFn: () => auditApi.getAuditLogs(page, limit, search),
    });
};
