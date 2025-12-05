// import { Patient } from './patient.types';
// import { Agent } from './agent.types';

export interface Bill {
    id: string;
    billNumber: string;
    patientId: string;
    patientName: string;
    agentId?: string;
    agentName?: string;
    amount: number;
    amountPaid: number;
    status: 'pending' | 'paid' | 'overdue' | 'cancelled';
    department: string;
    serviceDescription: string;
    dueDate: string;
    createdAt: string;
    updatedAt: string;
}

export interface BillListResponse {
    data: Bill[];
    total: number;
    page: number;
    limit: number;
}

export interface CreateBillRequest {
    patientId: string;
    agentId?: string;
    amount: number;
    department: string;
    serviceDescription: string;
    dueDate: string;
}
