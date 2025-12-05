import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    UserCheck,
    Receipt,
    ArrowRightLeft,
    Wallet,
    BarChart3,
    ShieldCheck,
    Bell
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/patients', label: 'Patients', icon: Users },
    { href: '/agents', label: 'Agents', icon: UserCheck },
    { href: '/bills', label: 'Bills', icon: Receipt },
    { href: '/transactions', label: 'Transactions', icon: ArrowRightLeft },
    { href: '/wallets', label: 'Wallets', icon: Wallet },
    { href: '/reports', label: 'Reports', icon: BarChart3 },
    { href: '/audit', label: 'Audit Logs', icon: ShieldCheck },
    { href: '/notifications', label: 'Notifications', icon: Bell },
];

export const Sidebar = () => {
    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-background">
            <div className="flex h-16 items-center border-b px-6">
                <h1 className="text-xl font-bold text-primary">SwiftRev</h1>
            </div>
            <div className="flex flex-col gap-1 p-4">
                {navItems.map((item) => (
                    <NavLink
                        key={item.href}
                        to={item.href}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                            )
                        }
                    >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                    </NavLink>
                ))}
            </div>
            <div className="absolute bottom-4 left-0 w-full px-4">
                <Button variant="outline" className="w-full justify-start gap-2">
                    Log Out
                </Button>
            </div>
        </aside>
    );
};
