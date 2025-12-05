import apiClient from './client';
import type { CreatePatientRequest, Patient, PatientListResponse } from '../types/patient.types';

export const getPatients = async (page = 1, limit = 10, search = ''): Promise<PatientListResponse> => {
    // Mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockPatients: Patient[] = Array.from({ length: limit }, (_, i) => ({
                id: `${(page - 1) * limit + i + 1}`,
                patientId: `PAT-${(page - 1) * limit + i + 1001}`,
                name: `Patient ${search ? search : (page - 1) * limit + i + 1}`,
                email: `patient${(page - 1) * limit + i + 1}@example.com`,
                phone: '123-456-7890',
                walletBalance: Math.floor(Math.random() * 1000),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }));

            resolve({
                data: mockPatients,
                total: 50,
                page,
                limit
            });
        }, 500);
    });
    // const response = await apiClient.get<PatientListResponse>('/patients', { params: { page, limit, search } });
    // return response.data;
};

export const getPatient = async (id: string): Promise<Patient> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id,
                patientId: `PAT-${1000 + parseInt(id)}`,
                name: `Patient ${id}`,
                email: `patient${id}@example.com`,
                phone: '123-456-7890',
                walletBalance: 250.00,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
        }, 500);
    });
    // const response = await apiClient.get<Patient>(`/patients/${id}`);
    // return response.data;
};

export const createPatient = async (data: CreatePatientRequest): Promise<Patient> => {
    const response = await apiClient.post<Patient>('/patients', data);
    return response.data;
};
