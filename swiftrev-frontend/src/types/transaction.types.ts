export type TransactionType = 'cash' | 'wallet' | 'card' | 'bank_transfer' | 'refund';
export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface Transaction {
    id: string;
    transactionId: string;
    type: TransactionType;
    amount: number;
    status: TransactionStatus;
    date: string;
    billId?: string;
    billNumber?: string;
    patientId: string;
    patientName: string;
    paymentMethod?: string;
    referenceNumber?: string;
    notes?: string;
}

export interface TransactionListResponse {
    data: Transaction[];
    total: number;
    page: number;
    limit: number;
}

export interface CreateTransactionRequest {
    billId?: string;
    patientId: string;
    amount: number;
    type: TransactionType;
    paymentMethod?: string;
    notes?: string;
}
