import { useState } from 'react';
import {
    Search,
    Wallet as WalletIcon,
    CreditCard,
    History,
    AlertCircle
} from 'lucide-react';
import { useWallets } from '../../hooks/useWallets';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from '../../components/ui/Card';

const WalletsList = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const { data, isLoading } = useWallets(page, 10, searchTerm);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setSearchTerm(search);
        setPage(1);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Wallets</h2>
                    <p className="text-muted-foreground">
                        Manage patient digital wallets and balances
                    </p>
                </div>
                <Button>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Top Up Wallet
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-primary text-primary-foreground">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Balance Held</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$124,500.00</div>
                        <p className="text-xs opacity-80">Across all active wallets</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Low Balance Alerts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">12</div>
                        <p className="text-xs text-muted-foreground">Wallets below $50.00</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Frozen Wallets</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">3</div>
                        <p className="text-xs text-muted-foreground">Requires attention</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Wallet Accounts</CardTitle>
                    <CardDescription>
                        List of all patient wallets.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between py-4">
                        <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2">
                            <div className="relative w-full">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Search wallets..."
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
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Wallet ID</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Patient</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Balance</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Last Updated</th>
                                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan={6} className="h-24 text-center">
                                                Loading wallets...
                                            </td>
                                        </tr>
                                    ) : data?.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="h-24 text-center">
                                                No wallets found.
                                            </td>
                                        </tr>
                                    ) : (
                                        data?.data.map((wallet) => (
                                            <tr key={wallet.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                                <td className="p-4 align-middle font-medium flex items-center gap-2">
                                                    <WalletIcon className="h-4 w-4 text-muted-foreground" />
                                                    {wallet.walletId}
                                                </td>
                                                <td className="p-4 align-middle">{wallet.patientName}</td>
                                                <td className="p-4 align-middle font-bold text-lg">
                                                    ${wallet.balance.toLocaleString()}
                                                </td>
                                                <td className="p-4 align-middle">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${wallet.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                        {wallet.status === 'active' ? 'Active' : 'Frozen'}
                                                    </span>
                                                </td>
                                                <td className="p-4 align-middle">
                                                    {new Date(wallet.updatedAt).toLocaleDateString()}
                                                </td>
                                                <td className="p-4 align-middle text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button variant="ghost" size="icon" title="Transaction History">
                                                            <History className="h-4 w-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" title="Manage" className="text-yellow-600">
                                                            <AlertCircle className="h-4 w-4" />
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

export default WalletsList;
