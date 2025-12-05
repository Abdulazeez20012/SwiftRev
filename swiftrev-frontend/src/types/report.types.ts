export interface ReportConfig {
    startDate: string;
    endDate: string;
    type: string;
}

export interface RevenueReportData {
    date: string;
    revenue: number;
}

export interface AgentPerformanceData {
    agentId: string;
    agentName: string;
    collections: number;
    transactionCount: number;
}
