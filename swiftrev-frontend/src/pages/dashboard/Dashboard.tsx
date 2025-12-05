import { useQuery } from '@tanstack/react-query';
import {
    DollarSign,
    Users,
    UserCheck,
    Activity
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { getDashboardStats } from '../../api/dashboard.api';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

const data = [
    { name: 'Jan', total: 1500 },
    { name: 'Feb', total: 2300 },
    { name: 'Mar', total: 3200 },
    { name: 'Apr', total: 4500 },
    { name: 'May', total: 5100 },
    { name: 'Jun', total: 6800 },
];

const Dashboard = () => {
    const { data: stats, isLoading } = useQuery({
        queryKey: ['dashboardStats'],
        queryFn: () => getDashboardStats(),
    });

    if (isLoading) {
        return <div>Loading dashboard...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Total Revenue"
                    value={`$${stats?.totalRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    description="from last month"
                    trend={{ value: stats?.trends.revenue || 0, label: 'revenue' }}
                />
                <StatsCard
                    title="Active Patients"
                    value={stats?.activePatients || 0}
                    icon={Users}
                    description="active patients"
                    trend={{ value: stats?.trends.patients || 0, label: 'patients' }}
                />
                <StatsCard
                    title="Active Agents"
                    value={stats?.activeAgents || 0}
                    icon={UserCheck}
                    description="active agents"
                    trend={{ value: stats?.trends.agents || 0, label: 'agents' }}
                />
                <StatsCard
                    title="Total Transactions"
                    value={stats?.totalTransactions || 0}
                    icon={Activity}
                    description="processed transactions"
                    trend={{ value: stats?.trends.transactions || 0, label: 'transactions' }}
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Revenue Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[350px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                    <XAxis
                                        dataKey="name"
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `$${value}`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--background)', borderRadius: '8px' }}
                                        itemStyle={{ color: 'var(--foreground)' }}
                                    />
                                    <Bar dataKey="total" fill="currentColor" radius={[4, 4, 0, 0]} className="fill-primary" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Sales</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            <div className="flex items-center">
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Olivia Martin</p>
                                    <p className="text-sm text-muted-foreground">
                                        olivia.martin@email.com
                                    </p>
                                </div>
                                <div className="ml-auto font-medium">+$1,999.00</div>
                            </div>
                            <div className="flex items-center">
                                <div className="ml-4 space-y-1">
                                    <p className="text-sm font-medium leading-none">Jackson Lee</p>
                                    <p className="text-sm text-muted-foreground">jackson.lee@email.com</p>
                                </div>
                                <div className="ml-auto font-medium">+$39.00</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
