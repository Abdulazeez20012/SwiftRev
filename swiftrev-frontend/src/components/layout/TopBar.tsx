import { Bell, Search, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../hooks/useAuth';

export const TopBar = () => {
    const { user, logout } = useAuth();

    return (
        <header className="fixed left-64 top-0 z-30 flex h-16 w-[calc(100%-16rem)] items-center justify-between border-b bg-background px-6">
            <div className="flex w-96 items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search..."
                    className="h-9 border-none bg-muted/50 focus-visible:ring-0"
                />
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                </Button>
                <div className="flex items-center gap-2 border-l pl-4">
                    <div className="flex flex-col text-right">
                        <span className="text-sm font-medium">{user?.name || 'User'}</span>
                        <span className="text-xs text-muted-foreground capitalize">{user?.role || 'Role'}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full bg-muted" onClick={logout}>
                        <User className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </header>
    );
};
