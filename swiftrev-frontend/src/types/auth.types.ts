export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'finance' | 'agent';
    phone: string;
    isActive: boolean;
    twoFactorEnabled: boolean;
}

export interface LoginRequest {
    email: string;
    password: string;
    twoFactorCode?: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    phone: string;
}

export interface AuthResponse {
    user: User;
    accessToken: string;
    refreshToken: string;
}
