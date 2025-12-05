export interface Patient {
    id: string;
    patientId: string;
    name: string;
    email?: string;
    phone: string;
    walletBalance: number;
    demographics?: {
        dateOfBirth?: string;
        gender?: string;
        address?: string;
        city?: string;
        state?: string;
        zipCode?: string;
    };
    createdAt: string;
    updatedAt: string;
}

export interface PatientListResponse {
    data: Patient[];
    total: number;
    page: number;
    limit: number;
}

export interface CreatePatientRequest {
    name: string;
    phone: string;
    email?: string;
    demographics?: {
        dateOfBirth?: string;
        gender?: 'male' | 'female' | 'other';
        address?: string;
    };
}
