export interface Wallet {
    id: string;
    walletId: string;
    patientId: string;
    patientName: string;
    balance: number;
    currency: string;
    status: 'active' | 'frozen';
    createdAt: string;
    updatedAt: string;
}

export interface WalletTransaction {
    id: string;
    walletId: string;
    type: 'credit' | 'debit';
    amount: number;
    description: string;
    referenceId?: string;
    date: string;
}

export interface WalletListResponse {
    data: Wallet[];
    total: number;
    page: number;
    limit: number;
}
