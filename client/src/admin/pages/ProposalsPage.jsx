import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, AlertCircle, DollarSign, Calendar, Mail, CheckCircle, Search, FileText } from 'lucide-react';
import api from '../api';

export default function ProposalsPage() {
    const [proposals, setProposals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState('');
    const [selected, setSelected] = useState(null);

    const loadProposals = () => {
        setLoading(true);
        api.get(`/system/proposals?page=${page}&limit=20`)
            .then(({ data }) => {
                if (data.success) {
                    setProposals(data.data || []);
                    setTotal(data.total || 0);
                }
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadProposals(); }, [page]);

    const deleteProposal = async (id) => {
        if (!window.confirm('Are you sure you want to delete this proposal request?')) return;
        try {
            await api.delete(`/system/proposals/${id}`);
            loadProposals();
        } catch (error) {
            console.error('Failed to delete proposal', error);
        }
    };

    const markAsRead = async (id) => {
        try {
            await api.put(`/system/notifications/${id}/read`);
            setProposals(prev => prev.map(p => p._id === id ? { ...p, status: 'read' } : p));
        } catch (error) {}
    };

    const filtered = search
        ? proposals.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.email.toLowerCase().includes(search.toLowerCase()))
        : proposals;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">Project Proposals</h2>
                    <p className="text-gray-500 text-sm mt-1">{total} proposal requests from visitors</p>
                </div>
                <div className="relative w-full sm:w-64">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input 
                        value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or email..."
                        className="w-full bg-dark-800 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-primary-500/50" 
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 bg-dark-800 border border-dark-700/50 rounded-2xl shadow-card overflow-hidden flex flex-col h-[calc(100vh-200px)]">
                    <div className="p-4 border-b border-dark-700 font-semibold text-white bg-dark-900/50">
                        Requests
                    </div>
                    <div className="overflow-y-auto flex-1 p-2 space-y-1">
                        {loading ? (
                            Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-16 bg-dark-700/50 rounded-xl animate-pulse m-2" />)
                        ) : filtered.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 text-sm">No proposals found.</div>
                        ) : (
                            filtered.map((p) => (
                                <button
                                    key={p._id}
                                    onClick={() => { setSelected(p); if (p.status === 'new') markAsRead(p._id); }}
                                    className={`w-full text-left p-4 rounded-xl transition-all flex items-center gap-3 relative overflow-hidden group border ${
                                        selected?._id === p._id ? 'bg-primary-500/10 border-primary-500/30' : 'bg-transparent border-transparent hover:bg-dark-700'
                                    }`}
                                >
                                    {p.status === 'new' && (
                                        <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary-500 shadow-[0_0_10px_rgba(91,110,245,0.8)]" />
                                    )}
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                                        selected?._id === p._id ? 'bg-btn-gradient shadow-glow-primary text-white' : 'bg-dark-900 text-gray-400 group-hover:text-white'
                                    }`}>
                                        <FileText size={18} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className={`text-sm font-medium truncate ${selected?._id === p._id ? 'text-white' : 'text-gray-300'}`}>
                                            {p.name}
                                        </h4>
                                        <p className="text-xs text-gray-500 truncate">{new Date(p.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    {p.status === 'new' && <div className="w-2 h-2 rounded-full bg-primary-500" />}
                                </button>
                            ))
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2 bg-dark-800 border border-dark-700/50 rounded-2xl shadow-card p-6 min-h-[500px] flex flex-col relative overflow-hidden">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-900/5 rounded-full blur-[80px] pointer-events-none" />

                    {selected ? (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 flex-1 flex flex-col">
                            <div className="flex items-start justify-between pb-6 border-b border-dark-700">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-1">{selected.name}</h3>
                                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                                        <a href={`mailto:${selected.email}`} className="flex items-center gap-1.5 hover:text-primary-400 transition-colors">
                                            <Mail size={14} /> {selected.email}
                                        </a>
                                        <span className="w-1 h-1 rounded-full bg-dark-600" />
                                        <span>{new Date(selected.createdAt).toLocaleString()}</span>
                                    </div>
                                </div>
                                <button onClick={() => deleteProposal(selected._id)} className="p-2.5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all" title="Delete proposal">
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4 py-6">
                                <div className="bg-dark-900/50 border border-dark-600 rounded-xl p-4 flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-green-500/10 text-green-400 flex items-center justify-center">
                                        <DollarSign size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-0.5">Budget Estimate</p>
                                        <p className="font-semibold text-white">{selected.budget || 'Not specified'}</p>
                                    </div>
                                </div>
                                <div className="bg-dark-900/50 border border-dark-600 rounded-xl p-4 flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 text-accent-cyan flex items-center justify-center">
                                        <Calendar size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-0.5">Expected Timeline</p>
                                        <p className="font-semibold text-white">{selected.timeline || 'Not specified'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 bg-dark-900/40 border border-dark-700 rounded-xl p-6">
                                <h4 className="text-xs font-semibold text-primary-400 uppercase tracking-wider mb-4">Project Overview / Description</h4>
                                <div className="prose prose-invert max-w-none text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                                    {selected.message}
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-500 relative z-10">
                            <div className="w-16 h-16 rounded-2xl bg-dark-900 border border-dark-700 flex items-center justify-center mb-4 text-gray-600">
                                <FileText size={28} />
                            </div>
                            <h3 className="text-lg font-medium text-white mb-1">No Proposal Selected</h3>
                            <p className="text-sm max-w-[250px]">Select a proposal request from the list to view its complete details.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
