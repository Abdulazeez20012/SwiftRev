import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as agentsApi from '../api/agents.api';

export const useAgents = (page = 1, limit = 10, search = '') => {
    return useQuery({
        queryKey: ['agents', page, limit, search],
        queryFn: () => agentsApi.getAgents(page, limit, search),
    });
};

export const useCreateAgent = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: agentsApi.createAgent,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['agents'] });
        },
    });
};
