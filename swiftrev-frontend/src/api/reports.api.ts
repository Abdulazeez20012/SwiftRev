// import apiClient from './client';
import type { RevenueReportData, AgentPerformanceData } from '../types/report.types';

export const getRevenueReport = async (_startDate: string, _endDate: string): Promise<RevenueReportData[]> => {
    // Mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            const days = 30;
            const data: RevenueReportData[] = Array.from({ length: days }, (_, i) => ({
                date: new Date(Date.now() - (days - i) * 86400000).toISOString().split('T')[0],
                revenue: Math.floor(Math.random() * 5000) + 1000
            }));
            resolve(data);
        }, 1000);
    });
};

export const getAgentPerformanceReport = async (): Promise<AgentPerformanceData[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const agents = ['Agent A', 'Agent B', 'Agent C', 'Agent D', 'Agent E'];
            const data: AgentPerformanceData[] = agents.map((agent, i) => ({
                agentId: `AGT-${i + 1}`,
                agentName: agent,
                collections: Math.floor(Math.random() * 50000) + 10000,
                transactionCount: Math.floor(Math.random() * 500) + 50
            }));
            resolve(data);
        }, 1000);
    });
};
