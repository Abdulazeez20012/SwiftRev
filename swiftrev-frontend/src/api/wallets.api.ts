// import apiClient from './client';
import type { Wallet, WalletListResponse, WalletTransaction } from '../types/wallet.types';

export const getWallets = async (page = 1, limit = 10, search = ''): Promise<WalletListResponse> => {
    // Mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockWallets: Wallet[] = Array.from({ length: limit }, (_, i) => ({
                id: `${(page - 1) * limit + i + 1}`,
                walletId: `WAL-${(page - 1) * limit + i + 5001}`,
                patientId: `PAT-${(page - 1) * limit + i + 500}`,
                patientName: `Patient ${search ? search : (page - 1) * limit + i + 1}`,
                balance: Math.floor(Math.random() * 5000),
                currency: 'USD',
                status: Math.random() > 0.1 ? 'active' : 'frozen',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }));

            resolve({
                data: mockWallets,
                total: 75,
                page,
                limit
            });
        }, 500);
    });
};

export const getWalletTransactions = async (walletId: string): Promise<WalletTransaction[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const txns: WalletTransaction[] = Array.from({ length: 5 }, (_, i) => ({
                id: `WTX-${i}-${walletId}`,
                walletId,
                type: Math.random() > 0.5 ? 'credit' : 'debit',
                amount: Math.floor(Math.random() * 500),
                description: Math.random() > 0.5 ? 'Top up' : 'Bill Payment',
                date: new Date().toISOString()
            }));
            resolve(txns);
        }, 500);
    });
};
