import { useQuery } from '@tanstack/react-query';
import * as reportsApi from '../api/reports.api';

export const useRevenueReport = (startDate: string, endDate: string) => {
    return useQuery({
        queryKey: ['revenueReport', startDate, endDate],
        queryFn: () => reportsApi.getRevenueReport(startDate, endDate),
    });
};

export const useAgentPerformanceReport = () => {
    return useQuery({
        queryKey: ['agentPerformanceReport'],
        queryFn: () => reportsApi.getAgentPerformanceReport(),
    });
};
