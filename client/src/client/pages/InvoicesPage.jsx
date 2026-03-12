import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Search, Filter, CheckCircle, Clock, AlertTriangle, DollarSign } from 'lucide-react';
import api from '../api';

const statusStyle = {
    paid: { cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20', label: 'Paid', icon: CheckCircle },
    pending: { cls: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20', label: 'Pending', icon: Clock },
    overdue: { cls: 'bg-red-500/15 text-red-400 border-red-500/20', label: 'Overdue', icon: AlertTriangle },
};

const tabs = ['All Invoices', 'Paid', 'Pending', 'Overdue'];

export default function InvoicesPage() {
    const [invoices, setInvoices] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('All Invoices');
    const [search, setSearch] = useState('');
    const [paying, setPaying] = useState(null);

    useEffect(() => {
        api.get('/client/invoices')
            .then(({ data }) => {
                setInvoices(data.data || []);
                setStats(data.stats || {});
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filtered = invoices.filter(inv => {
        const matchTab = activeTab === 'All Invoices' || inv.status === activeTab.toLowerCase();
        const matchSearch = !search || inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) || inv.description?.toLowerCase().includes(search.toLowerCase());
        return matchTab && matchSearch;
    });

    const handlePay = async (id) => {
        setPaying(id);
        try {
            const { data } = await api.put(`/client/invoices/${id}/pay`);
            setInvoices(prev => prev.map(inv => inv._id === id ? data.data : inv));
        } catch (e) { alert('Failed to process payment.'); }
        finally { setPaying(null); }
    };

    return (
        <div className="space-y-7">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Billing & Invoices</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage your payment history and current balances</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/8 hover:bg-white/8 text-gray-300 hover:text-white font-medium rounded-xl transition-all text-sm">
                    <Download size={15} /> Export All
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    { label: 'Total Balance', value: `$${(stats.totalBalance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, sub: '+5.2% from last month', icon: DollarSign, color: 'bg-indigo-500/15 text-indigo-400' },
                    { label: 'Recent Payments', value: `$${(stats.recentPayments || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, sub: 'Total paid', icon: CheckCircle, color: 'bg-emerald-500/15 text-emerald-400' },
                    { label: 'Pending Invoices', value: stats.pendingCount || 0, sub: 'Awaiting payment', icon: Clock, color: 'bg-yellow-500/15 text-yellow-400' },
                ].map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                        className="bg-[#13131f] border border-white/5 rounded-2xl p-5 flex items-start justify-between">
                        <div>
                            <p className="text-gray-500 text-sm mb-2">{s.label}</p>
                            <p className="text-2xl font-bold text-white">{s.value}</p>
                            <p className="text-gray-600 text-xs mt-1">{s.sub}</p>
                        </div>
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${s.color}`}>
                            <s.icon size={20} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Table Card */}
            <div className="bg-[#13131f] border border-white/5 rounded-2xl overflow-hidden">
                {/* Tabs & search */}
                <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-white/5 gap-4 flex-wrap">
                    <div className="flex gap-1">
                        {tabs.map(t => (
                            <button key={t} onClick={() => setActiveTab(t)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === t ? 'text-indigo-300 border-b-2 border-indigo-500' : 'text-gray-500 hover:text-gray-300'}`}>
                                {t}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                        <input value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search invoices..."
                            className="bg-[#0d0d18] border border-white/8 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 w-44" />
                    </div>
                </div>

                {/* Table */}
                {loading ? (
                    <div className="p-6 space-y-3">
                        {[...Array(4)].map((_, i) => <div key={i} className="h-14 bg-white/3 rounded-xl animate-pulse" />)}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-gray-600 text-[11px] font-semibold uppercase tracking-wider">
                                    <th className="px-6 py-3 text-left">Invoice ID</th>
                                    <th className="px-6 py-3 text-left">Billing Date</th>
                                    <th className="px-6 py-3 text-left">Description</th>
                                    <th className="px-6 py-3 text-right">Amount</th>
                                    <th className="px-6 py-3 text-center">Status</th>
                                    <th className="px-6 py-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filtered.length === 0 ? (
                                    <tr><td colSpan={6} className="text-center py-14 text-gray-600">No invoices found.</td></tr>
                                ) : filtered.map((inv, i) => {
                                    const st = statusStyle[inv.status] || statusStyle.pending;
                                    return (
                                        <tr key={inv._id} className="hover:bg-white/2 transition-colors">
                                            <td className="px-6 py-4 text-indigo-400 font-semibold text-sm">#{inv.invoiceNumber}</td>
                                            <td className="px-6 py-4 text-gray-400 text-sm">
                                                {new Date(inv.billingDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </td>
                                            <td className="px-6 py-4 text-gray-300 text-sm max-w-[200px] truncate">{inv.description || inv.project || '—'}</td>
                                            <td className="px-6 py-4 text-right text-white font-semibold text-sm">
                                                ${inv.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${st.cls}`}>
                                                    <st.icon size={11} /> {st.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                {inv.status === 'pending' ? (
                                                    <button onClick={() => handlePay(inv._id)} disabled={paying === inv._id}
                                                        className="text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-1.5 rounded-lg hover:from-indigo-400 hover:to-violet-500 transition-all disabled:opacity-50">
                                                        {paying === inv._id ? '...' : 'Pay Now'}
                                                    </button>
                                                ) : (
                                                    <button className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">Details</button>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                        <div className="px-6 py-4 border-t border-white/5 text-gray-600 text-xs">
                            Showing {filtered.length} of {invoices.length} entries
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
