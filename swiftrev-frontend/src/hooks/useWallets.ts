import { useQuery } from '@tanstack/react-query';
import * as walletsApi from '../api/wallets.api';

export const useWallets = (page = 1, limit = 10, search = '') => {
    return useQuery({
        queryKey: ['wallets', page, limit, search],
        queryFn: () => walletsApi.getWallets(page, limit, search),
    });
};

export const useWalletTransactions = (walletId: string) => {
    return useQuery({
        queryKey: ['walletTransactions', walletId],
        queryFn: () => walletsApi.getWalletTransactions(walletId),
        enabled: !!walletId
    });
};
