import apiClient from './client';
import type { Transaction, TransactionListResponse, CreateTransactionRequest } from '../types/transaction.types';

export const getTransactions = async (page = 1, limit = 10, _search = '', _type = '', _status = ''): Promise<TransactionListResponse> => {
    // Mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockTransactions: Transaction[] = Array.from({ length: limit }, (_, i) => ({
                id: `${(page - 1) * limit + i + 1}`,
                transactionId: `TXN-${(page - 1) * limit + i + 10001}`,
                type: ['cash', 'wallet', 'card', 'bank_transfer', 'refund'][Math.floor(Math.random() * 5)] as any,
                amount: Math.floor(Math.random() * 1000) + 50,
                status: ['pending', 'completed', 'failed', 'refunded'][Math.floor(Math.random() * 4)] as any,
                date: new Date(Date.now() - Math.floor(Math.random() * 86400000 * 30)).toISOString(),
                patientId: `PAT-${(page - 1) * limit + i + 500}`,
                patientName: `Patient ${(page - 1) * limit + i + 1}`,
                billNumber: `BILL-${(page - 1) * limit + i + 10001}`,
                paymentMethod: 'Visa **** 4242'
            }));

            resolve({
                data: mockTransactions,
                total: 150,
                page,
                limit
            });
        }, 500);
    });
};

export const createTransaction = async (data: CreateTransactionRequest): Promise<Transaction> => {
    const response = await apiClient.post<Transaction>('/transactions', data);
    return response.data;
};
