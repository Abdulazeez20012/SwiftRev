export interface Agent {
    id: string;
    agentId: string;
    name: string;
    email: string;
    department: string;
    totalCollections: number;
    performanceScore: number;
    status: 'active' | 'inactive';
    createdAt: string;
}

export interface AgentListResponse {
    data: Agent[];
    total: number;
    page: number;
    limit: number;
}

export interface CreateAgentRequest {
    name: string;
    email: string;
    department: string;
}
