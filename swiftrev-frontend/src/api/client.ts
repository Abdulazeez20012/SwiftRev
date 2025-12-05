import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor
apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                // Here you would implement refresh token logic
                // For now, we will logout if unauthorized
                useAuthStore.getState().logout();
                window.location.href = '/login';
                return Promise.reject(error);
            } catch (e) {
                useAuthStore.getState().logout();
                window.location.href = '/login';
                return Promise.reject(e);
            }
        }
        return Promise.reject(error);
    }
);

export default apiClient;
