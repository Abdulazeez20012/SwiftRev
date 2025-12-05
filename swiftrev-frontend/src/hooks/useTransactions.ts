import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as transactionsApi from '../api/transactions.api';

export const useTransactions = (page = 1, limit = 10, search = '', type = '', status = '') => {
    return useQuery({
        queryKey: ['transactions', page, limit, search, type, status],
        queryFn: () => transactionsApi.getTransactions(page, limit, search, type, status),
    });
};

export const useCreateTransaction = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: transactionsApi.createTransaction,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
        },
    });
};
