// import apiClient from './client';
import type { Notification, NotificationListResponse } from '../types/notification.types';

export const getNotifications = async (): Promise<NotificationListResponse> => {
    // Mock data
    return new Promise((resolve) => {
        setTimeout(() => {
            const mockNotifications: Notification[] = Array.from({ length: 5 }, (_, i) => ({
                id: `NOT-${i + 1}`,
                userId: 'USR-1',
                title: ['Payment Received', 'Report Ready', 'New Agent', 'System Alert', 'Bill Overdue'][i],
                message: 'This is a sample notification message.',
                type: ['success', 'info', 'info', 'warning', 'error'][i] as any,
                isRead: i > 2,
                timestamp: new Date(Date.now() - i * 3600000).toISOString()
            }));

            resolve({
                data: mockNotifications,
                unreadCount: 3
            });
        }, 500);
    });
};

export const markAsRead = async (id: string): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`Notification ${id} marked as read`);
            resolve();
        }, 200);
    });
};
