import { useState } from 'react';
import {
    Plus,
    Search,
    Eye,
    Edit,
    Trash2,
    Trophy
} from 'lucide-react';
import { useAgents } from '../../hooks/useAgents';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from '../../components/ui/Card';

const AgentsList = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const { data, isLoading } = useAgents(page, 10, searchTerm);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setSearchTerm(search);
        setPage(1);
    };

    const getPerformanceColor = (score: number) => {
        if (score >= 90) return 'text-green-500';
        if (score >= 80) return 'text-blue-500';
        if (score >= 70) return 'text-yellow-500';
        return 'text-red-500';
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Agents</h2>
                    <p className="text-muted-foreground">
                        Manage agent performance and assignments
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Trophy className="mr-2 h-4 w-4" />
                        Leaderboard
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Agent
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Agents</CardTitle>
                    <CardDescription>
                        List of active agents and their performance metrics.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between py-4">
                        <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2">
                            <div className="relative w-full">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Search agents..."
                                    className="pl-8"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <Button type="submit" variant="secondary">Search</Button>
                        </form>
                    </div>

                    <div className="rounded-md border">
                        <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Agent ID</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Department</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Total Collections</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Performance</th>
                                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan={6} className="h-24 text-center">
                                                Loading agents...
                                            </td>
                                        </tr>
                                    ) : data?.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="h-24 text-center">
                                                No agents found.
                                            </td>
                                        </tr>
                                    ) : (
                                        data?.data.map((agent) => (
                                            <tr key={agent.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                                <td className="p-4 align-middle font-medium">{agent.agentId}</td>
                                                <td className="p-4 align-middle">
                                                    <div className="flex flex-col">
                                                        <span className="font-medium">{agent.name}</span>
                                                        <span className="text-xs text-muted-foreground">{agent.email}</span>
                                                    </div>
                                                </td>
                                                <td className="p-4 align-middle">{agent.department}</td>
                                                <td className="p-4 align-middle font-semibold">
                                                    ${agent.totalCollections.toLocaleString()}
                                                </td>
                                                <td className="p-4 align-middle">
                                                    <span className={`font-bold ${getPerformanceColor(agent.performanceScore)}`}>
                                                        {agent.performanceScore}%
                                                    </span>
                                                </td>
                                                <td className="p-4 align-middle text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button variant="ghost" size="icon" title="View Details">
                                                            <Eye className="h-4 w-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" title="Edit">
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" title="Delete" className="text-red-500 hover:text-red-600">
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="flex items-center justify-end space-x-2 py-4">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1 || isLoading}
                        >
                            Previous
                        </Button>
                        <div className="text-sm text-muted-foreground">
                            Page {page} of {Math.ceil((data?.total || 0) / 10)}
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPage((p) => p + 1)}
                            disabled={!data || page * 10 >= data.total || isLoading}
                        >
                            Next
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AgentsList;
