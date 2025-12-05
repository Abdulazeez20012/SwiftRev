import apiClient from './client';
import type { LoginRequest, AuthResponse, RegisterRequest } from '../types/auth.types';

export const login = async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    return response.data;
};

export const register = async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    return response.data;
};

export const logout = async (): Promise<void> => {
    await apiClient.post('/auth/logout');
};

// Mock function for development if backend isn't ready
export const mockLogin = async (credentials: LoginRequest): Promise<AuthResponse> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                user: {
                    id: '1',
                    name: 'Admin User',
                    email: credentials.email,
                    role: 'admin',
                    phone: '1234567890',
                    isActive: true,
                    twoFactorEnabled: false
                },
                accessToken: 'mock_access_token',
                refreshToken: 'mock_refresh_token'
            });
        }, 1000);
    });
};
