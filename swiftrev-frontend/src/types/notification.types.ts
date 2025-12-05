export interface Notification {
    id: string;
    userId: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    isRead: boolean;
    timestamp: string;
}

export interface NotificationListResponse {
    data: Notification[];
    unreadCount: number;
}
