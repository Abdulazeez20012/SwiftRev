import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as billsApi from '../api/bills.api';

export const useBills = (page = 1, limit = 10, search = '', status = '') => {
    return useQuery({
        queryKey: ['bills', page, limit, search, status],
        queryFn: () => billsApi.getBills(page, limit, search, status),
    });
};

export const useCreateBill = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: billsApi.createBill,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['bills'] });
        },
    });
};
