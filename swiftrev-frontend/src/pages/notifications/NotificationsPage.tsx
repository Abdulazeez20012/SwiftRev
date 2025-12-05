import {
    Bell,
    Check,
    Trash2,
    Info,
    CheckCircle,
    AlertTriangle,
    XCircle
} from 'lucide-react';
import { useNotifications, useMarkNotificationAsRead } from '../../hooks/useNotifications';
import { Button } from '../../components/ui/Button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from '../../components/ui/Card';

const NotificationsPage = () => {
    const { data, isLoading } = useNotifications();
    const { mutate: markAsRead } = useMarkNotificationAsRead();

    const getIcon = (type: string) => {
        switch (type) {
            case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
            case 'error': return <XCircle className="h-5 w-5 text-red-500" />;
            default: return <Info className="h-5 w-5 text-blue-500" />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
                    <p className="text-muted-foreground">
                        Manage your alerts and messages
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Check className="mr-2 h-4 w-4" />
                        Mark all as read
                    </Button>
                    <Button variant="ghost" className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Clear all
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="h-5 w-5" />
                        Recent Activity
                        {data?.unreadCount ? (
                            <span className="ml-2 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
                                {data.unreadCount} new
                            </span>
                        ) : null}
                    </CardTitle>
                    <CardDescription>
                        Stay updated with system events and changes.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex h-32 items-center justify-center text-muted-foreground">
                            Loading notifications...
                        </div>
                    ) : data?.data.length === 0 ? (
                        <div className="flex h-32 items-center justify-center text-muted-foreground">
                            No notifications to display.
                        </div>
                    ) : (
                        <div className="divide-y">
                            {data?.data.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`flex items-start gap-4 p-4 transition-colors hover:bg-muted/50 ${!notification.isRead ? 'bg-muted/30' : ''}`}
                                >
                                    <div className="mt-1">
                                        {getIcon(notification.type)}
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <div className="flex items-center justify-between">
                                            <p className={`text-sm font-medium leading-none ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                                                {notification.title}
                                            </p>
                                            <span className="text-xs text-muted-foreground">
                                                {new Date(notification.timestamp).toLocaleString()}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {notification.message}
                                        </p>
                                    </div>
                                    {!notification.isRead && (
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                            onClick={() => markAsRead(notification.id)}
                                            title="Mark as read"
                                        >
                                            <div className="h-2 w-2 rounded-full bg-primary" />
                                        </Button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default NotificationsPage;
