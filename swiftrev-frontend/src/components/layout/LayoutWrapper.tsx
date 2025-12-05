import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export const LayoutWrapper = () => {
    return (
        <div className="min-h-screen bg-muted/20">
            <Sidebar />
            <TopBar />
            <main className="pl-64 pt-16">
                <div className="container mx-auto p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
