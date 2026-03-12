import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Pencil, Trash2, X, Check, AlertCircle,
    UserCheck, UserX, Building2
} from 'lucide-react';
import api from '../api';

const empty = { name: '', email: '', password: '', phone: '', company: '', isVerified: false };

function StatusBadge({ verified }) {
    return verified
        ? <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/15 text-green-400 border border-green-500/20">Verified</span>
        : <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/15 text-yellow-400 border border-yellow-500/20">Pending</span>;
}

export default function ClientsPage() {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(empty);
    const [target, setTarget] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const load = () => {
        setLoading(true);
        api.get('/client/auth/all').then(({ data }) => setClients(data.data || []))
            .catch(() => setClients([]))
            .finally(() => setLoading(false));
    };
    useEffect(load, []);

    const filtered = clients.filter(c => {
        const matchesSearch = c.name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase()) || c.company?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' ? true : (filter === 'Verified' ? c.isVerified : !c.isVerified);
        return matchesSearch && matchesFilter;
    });

    const openCreate = () => { setForm(empty); setError(''); setModal('create'); };
    const openEdit = (c) => {
        setTarget(c);
        setForm({ name: c.name, email: c.email, password: '', phone: c.phone || '', company: c.company || '', isVerified: c.isVerified });
        setError('');
        setModal('edit');
    };
    const openDelete = (c) => { setTarget(c); setModal('delete'); };
    const close = () => { setModal(null); setTarget(null); setError(''); };

    const save = async (e) => {
        e.preventDefault(); setSaving(true); setError('');
        try {
            const payload = { ...form };
            if (!payload.password) delete payload.password;
            if (modal === 'create') {
                await api.post('/client/auth/create', payload);
            } else {
                await api.put(`/client/auth/${target._id}`, payload);
            }
            load(); close();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save');
        } finally { setSaving(false); }
    };

    const deleteClient = async () => {
        setSaving(true);
        try {
            await api.delete(`/client/auth/${target._id}`);
            load(); close();
        } catch (err) { setError(err.response?.data?.message || 'Failed'); }
        finally { setSaving(false); }
    };

    const toggleVerified = async (client) => {
        try {
            await api.put(`/client/auth/${client._id}`, { isVerified: !client.isVerified });
            // Optimistic update
            setClients(prev => prev.map(c => c._id === client._id ? { ...c, isVerified: !c.isVerified } : c));
        } catch { }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">Clients</h2>
                    <p className="text-gray-500 text-sm mt-1">{filtered.length} registered clients</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
                    <div className="relative w-full sm:w-auto">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..."
                            className="w-full sm:w-52 bg-dark-800 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-all" />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        {['All', 'Verified', 'Pending'].map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${filter === c ? 'bg-primary-500 text-white shadow-glow-primary' : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={openCreate}
                        className="flex flex-shrink-0 items-center justify-center gap-2 px-4 py-2 w-full sm:w-auto bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary hover:shadow-glow-pink transition-all">
                        <Plus size={16} /> Add Client
                    </motion.button>
                </div>
            </div>

            <div className="bg-dark-800 border border-dark-700/50 rounded-2xl overflow-hidden shadow-card">
                {loading ? (
                    <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-14 bg-dark-700 rounded-xl animate-pulse" />)}</div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                        <Building2 size={40} className="mx-auto mb-3 opacity-30" />
                        <p className="text-lg font-medium">No clients found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b border-dark-600 bg-dark-900/50">
                                <tr className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                                    <th className="px-5 py-4 text-left">Client</th>
                                    <th className="px-5 py-4 text-left">Company</th>
                                    <th className="px-5 py-4 text-left">Phone</th>
                                    <th className="px-5 py-4 text-left">Verified</th>
                                    <th className="px-5 py-4 text-left">Last Login</th>
                                    <th className="px-5 py-4 text-left">Joined</th>
                                    <th className="px-5 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dark-700">
                                {filtered.map(c => (
                                    <motion.tr key={c._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                        className="hover:bg-dark-700/40 transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                                                    {c.name?.[0]?.toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-white font-medium">{c.name}</p>
                                                    <p className="text-gray-500 text-xs">{c.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-gray-300">{c.company || '—'}</td>
                                        <td className="px-5 py-4 text-gray-400">{c.phone || '—'}</td>
                                        <td className="px-5 py-4">
                                            <button
                                                onClick={() => toggleVerified(c)}
                                                title="Click to toggle status"
                                                className="group flex items-center gap-1.5"
                                            >
                                                <StatusBadge verified={c.isVerified} />
                                                <span className="text-gray-600 text-xs opacity-0 group-hover:opacity-100 transition-opacity">(toggle)</span>
                                            </button>
                                        </td>
                                        <td className="px-5 py-4 text-gray-500 text-xs">{c.lastLogin ? new Date(c.lastLogin).toLocaleDateString() : '—'}</td>
                                        <td className="px-5 py-4 text-gray-500 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => openEdit(c)} className="p-2 rounded-lg text-gray-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all"><Pencil size={14} /></button>
                                                <button onClick={() => openDelete(c)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 size={14} /></button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Create / Edit Modal */}
            <AnimatePresence>
                {(modal === 'create' || modal === 'edit') && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between p-6 border-b border-dark-600">
                                <h3 className="text-lg font-bold text-white">{modal === 'create' ? 'Add Client' : 'Edit Client'}</h3>
                                <button onClick={close} className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5"><X size={18} /></button>
                            </div>
                            <form onSubmit={save} className="p-6 space-y-4">
                                {error && <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 text-sm"><AlertCircle size={15} />{error}</div>}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-gray-300 text-xs font-medium block mb-1.5">Full Name *</label>
                                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="John Doe"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" />
                                    </div>
                                    <div>
                                        <label className="text-gray-300 text-xs font-medium block mb-1.5">Email *</label>
                                        <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required placeholder="john@company.com"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-gray-300 text-xs font-medium block mb-1.5">{modal === 'edit' ? 'New Password (leave blank)' : 'Password *'}</label>
                                        <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required={modal === 'create'} placeholder="••••••" minLength={6}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" />
                                    </div>
                                    <div>
                                        <label className="text-gray-300 text-xs font-medium block mb-1.5">Company</label>
                                        <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Acme Inc."
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-gray-300 text-xs font-medium block mb-1.5">Phone</label>
                                    <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 9876543210"
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" />
                                </div>
                                <div className="flex items-center gap-3">
                                    <button type="button" onClick={() => setForm({ ...form, isVerified: !form.isVerified })}
                                        className={`w-10 h-6 rounded-full transition-all ${form.isVerified ? 'bg-green-500' : 'bg-dark-600'} relative`}>
                                        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${form.isVerified ? 'left-4' : 'left-0.5'}`} />
                                    </button>
                                    <span className="text-gray-300 text-sm">Mark as Verified</span>
                                </div>
                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium hover:bg-dark-600">Cancel</button>
                                    <button type="submit" disabled={saving}
                                        className="flex-1 py-2.5 bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary disabled:opacity-50 flex items-center justify-center gap-2">
                                        {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={15} />}
                                        {saving ? 'Saving…' : (modal === 'create' ? 'Add Client' : 'Save Changes')}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Delete Modal */}
            <AnimatePresence>
                {modal === 'delete' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                            className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-sm p-6 text-center shadow-2xl">
                            <div className="w-14 h-14 rounded-full bg-red-500/15 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
                                <Trash2 size={24} className="text-red-400" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Delete Client?</h3>
                            <p className="text-gray-400 text-sm mb-6">Remove <strong className="text-white">{target?.name}</strong> and all their data?</p>
                            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                            <div className="flex gap-3">
                                <button onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium">Cancel</button>
                                <button onClick={deleteClient} disabled={saving}
                                    className="flex-1 py-2.5 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 disabled:opacity-50">
                                    {saving ? 'Deleting…' : 'Delete'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
