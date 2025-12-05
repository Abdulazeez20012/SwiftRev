// import apiClient from '../api/client';

export interface DashboardStats {
    totalRevenue: number;
    totalTransactions: number;
    activePatients: number;
    activeAgents: number;
    trends: {
        revenue: number;
        transactions: number;
        patients: number;
        agents: number;
    };
}

export const getDashboardStats = async (_period: 'daily' | 'monthly' | 'yearly' = 'monthly'): Promise<DashboardStats> => {
    // Mock data for now
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                totalRevenue: 125000,
                totalTransactions: 1450,
                activePatients: 850,
                activeAgents: 24,
                trends: {
                    revenue: 12.5,
                    transactions: 8.2,
                    patients: 5.4,
                    agents: 0
                }
            });
        }, 1000);
    });
    // const response = await apiClient.get<DashboardStats>(`/dashboard/stats?period=${period}`);
    // return response.data;
};
