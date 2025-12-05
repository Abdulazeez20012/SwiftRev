import apiClient from './client';
import type { Agent, AgentListResponse, CreateAgentRequest } from '../types/agent.types';

export const getAgents = async (page = 1, limit = 10, search = ''): Promise<AgentListResponse> => {
    // Mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockAgents: Agent[] = Array.from({ length: limit }, (_, i) => ({
                id: `${(page - 1) * limit + i + 1}`,
                agentId: `AGT-${(page - 1) * limit + i + 101}`,
                name: `Agent ${search ? search : (page - 1) * limit + i + 1}`,
                email: `agent${(page - 1) * limit + i + 1}@swiftrev.com`,
                department: ['Collections', 'Customer Service', 'Sales'][Math.floor(Math.random() * 3)],
                totalCollections: Math.floor(Math.random() * 50000),
                performanceScore: Math.floor(Math.random() * 20) + 80, // 80-100
                status: 'active',
                createdAt: new Date().toISOString()
            }));

            resolve({
                data: mockAgents,
                total: 25,
                page,
                limit
            });
        }, 500);
    });
};

export const createAgent = async (data: CreateAgentRequest): Promise<Agent> => {
    const response = await apiClient.post<Agent>('/agents', data);
    return response.data;
};
