import { useState } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from '../../components/ui/Card';

const ReportsDashboard = () => {
    const [dateRange] = useState({
        start: new Date(Date.now() - 30 * 86400000).toISOString(),
        end: new Date().toISOString()
    });

    const { data: revenueData, isLoading: isLoadingRevenue } = useRevenueReport(dateRange.start, dateRange.end);
    const { data: agentData, isLoading: isLoadingAgents } = useAgentPerformanceReport();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Reports & Analytics</h2>
                    <p className="text-muted-foreground">
                        Financial insights and performance metrics
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Last 30 Days
                    </Button>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export PDF
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Revenue Trends</CardTitle>
                        <CardDescription>Daily revenue over the last 30 days</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            {isLoadingRevenue ? (
                                <div className="flex h-full items-center justify-center">Loading...</div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={revenueData}>
                                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                        <XAxis
                                            dataKey="date"
                                            stroke="#888888"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                            tickFormatter={(value) => value.slice(5)}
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
                                        <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Top Agents Performance</CardTitle>
                        <CardDescription>Total collections by agent</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            {isLoadingAgents ? (
                                <div className="flex h-full items-center justify-center">Loading...</div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={agentData} layout="vertical">
                                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal={false} />
                                        <XAxis type="number" hide />
                                        <YAxis
                                            dataKey="agentName"
                                            type="category"
                                            width={100}
                                            stroke="#888888"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                        />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'var(--background)', borderRadius: '8px' }}
                                            itemStyle={{ color: 'var(--foreground)' }}
                                        />
                                        <Bar dataKey="collections" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default ReportsDashboard;
