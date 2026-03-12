import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, CheckCircle, Clock, RefreshCw, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../api';

const STATUS_OPTS = ['new', 'pending', 'resolved'];

export default function ContactsPage() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('');
    const [selected, setSelected] = useState(null);
    const limit = 15;

    const fetchContacts = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ page, limit });
            if (filter) params.set('status', filter);
            const { data } = await api.get(`/contact?${params}`);
            setContacts(data.data || []);
            setTotal(data.total || 0);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchContacts(); }, [page, filter]);

    const updateStatus = async (id, status) => {
        await api.put(`/contact/${id}`, { status });
        fetchContacts();
    };

    const deleteContact = async (id) => {
        if (!window.confirm('Delete this contact submission?')) return;
        await api.delete(`/contact/${id}`);
        fetchContacts();
    };

    const filtered = search
        ? contacts.filter(c =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.email.toLowerCase().includes(search.toLowerCase()) ||
            c.subject?.toLowerCase().includes(search.toLowerCase())
        )
        : contacts;

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">Contact Submissions</h2>
                    <p className="text-gray-500 text-sm mt-1">{total} total submissions</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px] max-w-xs">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search contacts..."
                        className="w-full bg-dark-800 border border-dark-600 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-shadow focus:ring-2 focus:ring-primary-500/20"
                    />
                </div>
                <div className="flex gap-2">
                    {['', ...STATUS_OPTS].map(s => (
                        <button
                            key={s}
                            onClick={() => { setFilter(s); setPage(1); }}
                            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${filter === s
                                ? 'bg-primary-500 text-white shadow-glow-primary'
                                : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'
                                }`}
                        >
                            {s || 'All'}
                        </button>
                    ))}
                </div>
                <button onClick={fetchContacts} className="p-2.5 bg-dark-800 border border-dark-600 rounded-xl text-gray-400 hover:text-white transition-colors">
                    <RefreshCw size={16} />
                </button>
            </div>

            {/* Table */}
            <div className="bg-dark-800 border border-dark-700/50 shadow-card rounded-2xl overflow-hidden transition-shadow hover:shadow-card-hover">
                {loading ? (
                    <div className="p-8 space-y-3">
                        {[...Array(5)].map((_, i) => <div key={i} className="h-12 bg-white/5 rounded-xl animate-pulse" />)}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-16 text-gray-500">No submissions found.</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b border-dark-600 bg-dark-900/50">
                                <tr className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                                    <th className="text-left py-4 px-5">Name</th>
                                    <th className="text-left py-4 px-5">Email</th>
                                    <th className="text-left py-4 px-5">Subject</th>
                                    <th className="text-left py-4 px-5">Status</th>
                                    <th className="text-left py-4 px-5">Date</th>
                                    <th className="text-left py-4 px-5">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dark-700">
                                {filtered.map((c) => (
                                    <tr key={c._id} className="hover:bg-dark-700/50 transition-colors cursor-pointer group" onClick={() => setSelected(c)}>
                                        <td className="px-5 py-4 text-white font-medium">{c.name}</td>
                                        <td className="px-5 py-4 text-gray-400 group-hover:text-gray-300 transition-colors">{c.email}</td>
                                        <td className="px-5 py-4 text-gray-400 max-w-[200px] truncate">{c.subject}</td>
                                        <td className="px-5 py-4">
                                            <select
                                                value={c.status || 'new'}
                                                onClick={(e) => e.stopPropagation()}
                                                onChange={(e) => updateStatus(c._id, e.target.value)}
                                                className={`rounded-lg text-xs font-semibold px-2 py-1.5 border-0 outline-none cursor-pointer transition-colors ${c.status === 'resolved' ? 'bg-green-500/15 text-green-400 hover:bg-green-500/25'
                                                    : c.status === 'pending' ? 'bg-yellow-500/15 text-yellow-400 hover:bg-yellow-500/25'
                                                        : 'bg-primary-500/15 text-primary-400 hover:bg-primary-500/25'
                                                    }`}
                                            >
                                                {STATUS_OPTS.map(s => <option key={s} value={s} className="bg-dark-800 text-white">{s}</option>)}
                                            </select>
                                        </td>
                                        <td className="px-5 py-4 text-gray-500 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                                        <td className="px-5 py-4">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); deleteContact(c._id); }}
                                                className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {total > limit && (
                    <div className="flex items-center justify-between px-5 py-4 border-t border-white/5">
                        <p className="text-gray-500 text-sm">Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}</p>
                        <div className="flex gap-2">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 disabled:opacity-40">
                                <ChevronLeft size={16} />
                            </button>
                            <button onClick={() => setPage(p => p + 1)} disabled={page * limit >= total}
                                className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 disabled:opacity-40">
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Detail Modal */}
            {selected && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        onClick={e => e.stopPropagation()}
                        className="bg-dark-800 border border-dark-600 shadow-card rounded-2xl p-8 max-w-lg w-full relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-[40px] pointer-events-none" />
                        <h3 className="text-xl font-semibold text-white mb-6">Contact Detail</h3>
                        <div className="space-y-4 text-sm">
                            <div className="grid grid-cols-2 gap-4">
                                <div><p className="text-gray-500 mb-1">Name</p><p className="text-white font-medium">{selected.name}</p></div>
                                <div><p className="text-gray-500 mb-1">Email</p><p className="text-white">{selected.email}</p></div>
                            </div>
                            <div><p className="text-gray-500 mb-1">Subject</p><p className="text-white">{selected.subject}</p></div>
                            <div><p className="text-gray-500 mb-1">Message</p><p className="text-gray-300 leading-relaxed">{selected.message}</p></div>
                            <div><p className="text-gray-500 mb-1">Submitted</p><p className="text-gray-400">{new Date(selected.createdAt).toLocaleString()}</p></div>
                        </div>
                        <button onClick={() => setSelected(null)} className="mt-6 px-5 py-2 bg-white/10 text-white rounded-xl hover:bg-white/15 text-sm">Close</button>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
