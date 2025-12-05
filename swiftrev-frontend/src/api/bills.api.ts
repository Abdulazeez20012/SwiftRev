import apiClient from './client';
import type { Bill, BillListResponse, CreateBillRequest } from '../types/bill.types';

export const getBills = async (page = 1, limit = 10, _search = '', _status = ''): Promise<BillListResponse> => {
    // Mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockBills: Bill[] = Array.from({ length: limit }, (_, i) => ({
                id: `${(page - 1) * limit + i + 1}`,
                billNumber: `BILL-${(page - 1) * limit + i + 10001}`,
                patientId: `PAT-${(page - 1) * limit + i + 500}`,
                patientName: `Patient ${(page - 1) * limit + i + 1}`,
                amount: Math.floor(Math.random() * 5000) + 100,
                amountPaid: 0,
                status: ['pending', 'paid', 'overdue', 'cancelled'][Math.floor(Math.random() * 4)] as any,
                department: 'General',
                serviceDescription: 'Consultation',
                dueDate: new Date(Date.now() + 86400000 * 7).toISOString(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }));

            resolve({
                data: mockBills,
                total: 100,
                page,
                limit
            });
        }, 500);
    });
};

export const createBill = async (data: CreateBillRequest): Promise<Bill> => {
    const response = await apiClient.post<Bill>('/bills', data);
    return response.data;
};
