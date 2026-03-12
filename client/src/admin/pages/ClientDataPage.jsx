import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Pencil, Trash2, X, Check, AlertCircle,
    FolderKanban, DollarSign, MessageSquare, ChevronDown
} from 'lucide-react';
import api from '../api';

// ─── Projects Tab ──────────────────────────────────────────────────────────────
const STATUSES = ['active', 'testing', 'completed', 'on-hold'];
const empty_proj = { clientId: '', title: '', category: 'Web Application', description: '', status: 'active', phase: 'Planning', progress: 0, deadline: '', tags: [] };

function ProjectsTab({ clients, selectedClient }) {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(empty_proj);
    const [target, setTarget] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const load = () => {
        setLoading(true);
        api.get('/client/admin/projects').then(({ data }) => setProjects(data.data || []))
            .catch(() => setProjects([])).finally(() => setLoading(false));
    };
    useEffect(load, []);

    const filtered = projects.filter(p => {
        const matchesClient = (!selectedClient || p.client?._id === selectedClient);
        const matchesSearch = p.title?.toLowerCase().includes(search.toLowerCase()) || p.category?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' ? true : p.status === filter;
        return matchesClient && matchesSearch && matchesFilter;
    });

    const openCreate = () => { setForm({ ...empty_proj, clientId: selectedClient || '' }); setError(''); setModal('create'); };
    const openEdit = (p) => {
        setTarget(p);
        setForm({
            clientId: p.client?._id || p.client || '',
            title: p.title, category: p.category || '', description: p.description || '',
            status: p.status || 'active', phase: p.phase || '', progress: p.progress || 0,
            deadline: p.deadline ? p.deadline.split('T')[0] : '', tags: p.tags || []
        });
        setError(''); setModal('edit');
    };
    const openDelete = (p) => { setTarget(p); setModal('delete'); };
    const close = () => { setModal(null); setTarget(null); setError(''); };

    const save = async (e) => {
        e.preventDefault(); setSaving(true); setError('');
        try {
            const payload = { ...form, client: form.clientId };
            if (modal === 'create') await api.post('/client/admin/projects', payload);
            else await api.put(`/client/admin/projects/${target._id}`, payload);
            load(); close();
        } catch (err) { setError(err.response?.data?.message || 'Failed'); }
        finally { setSaving(false); }
    };

    const del = async () => {
        setSaving(true);
        try { await api.delete(`/client/admin/projects/${target._id}`); load(); close(); }
        catch (err) { setError(err.response?.data?.message || 'Failed'); }
        finally { setSaving(false); }
    };

    const statusColor = { active: 'bg-blue-500/15 text-blue-400', testing: 'bg-yellow-500/15 text-yellow-400', completed: 'bg-green-500/15 text-green-400', 'on-hold': 'bg-gray-500/15 text-gray-400' };

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <p className="text-gray-400 text-sm hidden sm:block">{filtered.length} projects</p>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-auto"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..."
                            className="w-full sm:w-48 bg-dark-900 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-all" />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto overflow-x-auto">
                        {['All', ...STATUSES].map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${filter === c ? 'bg-primary-500 text-white shadow-glow-primary' : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                    <button onClick={openCreate} className="flex-shrink-0 flex items-center justify-center gap-1.5 px-3 py-2 bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary hover:shadow-glow-pink"><Plus size={14} />New Project</button>
                </div>
            </div>
            <div className="bg-dark-900 border border-dark-700/50 rounded-2xl overflow-hidden">
                {loading ? <div className="p-6 space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-14 bg-dark-700 rounded-xl animate-pulse" />)}</div> :
                    filtered.length === 0 ? <div className="text-center py-16 text-gray-500"><FolderKanban size={36} className="mx-auto mb-3 opacity-30" /><p>No projects matched</p></div> :
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b border-dark-700 bg-dark-800/50"><tr className="text-gray-500 text-xs uppercase tracking-wider">
                                <th className="px-5 py-3 text-left">Project</th><th className="px-5 py-3 text-left">Client</th>
                                <th className="px-5 py-3 text-left">Status</th><th className="px-5 py-3 text-left">Progress</th>
                                <th className="px-5 py-3 text-left">Deadline</th><th className="px-5 py-3 text-right">Actions</th>
                            </tr></thead>
                            <tbody className="divide-y divide-dark-700/50">
                                {filtered.map(p => (
                                    <tr key={p._id} className="hover:bg-dark-700/30 transition-colors">
                                        <td className="px-5 py-3.5"><p className="text-white font-medium">{p.title}</p><p className="text-gray-500 text-xs">{p.category}</p></td>
                                        <td className="px-5 py-3.5 text-gray-400 text-xs">{p.client?.name || '—'}</td>
                                        <td className="px-5 py-3.5"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[p.status]}`}>{p.status}</span></td>
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-2"><div className="flex-1 h-1.5 bg-dark-600 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" style={{ width: `${p.progress || 0}%` }} /></div>
                                                <span className="text-gray-400 text-xs">{p.progress || 0}%</span></div>
                                        </td>
                                        <td className="px-5 py-3.5 text-gray-500 text-xs">{p.deadline ? new Date(p.deadline).toLocaleDateString() : '—'}</td>
                                        <td className="px-5 py-3.5"><div className="flex justify-end gap-2">
                                            <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-gray-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all"><Pencil size={13} /></button>
                                            <button onClick={() => openDelete(p)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 size={13} /></button>
                                        </div></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>}
            </div>

            <AnimatePresence>
                {(modal === 'create' || modal === 'edit') && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between p-6 border-b border-dark-600">
                                <h3 className="text-lg font-bold text-white">{modal === 'create' ? 'Create Project' : 'Edit Project'}</h3>
                                <button onClick={close} className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5"><X size={18} /></button>
                            </div>
                            <form onSubmit={save} className="p-6 space-y-4">
                                {error && <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 text-sm"><AlertCircle size={15} />{error}</div>}
                                <div>
                                    <label className="text-gray-300 text-xs font-medium block mb-1.5">Client *</label>
                                    <select value={form.clientId} onChange={e => setForm({ ...form, clientId: e.target.value })} required
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                        <option value="">Select client…</option>
                                        {clients.map(c => <option key={c._id} value={c._id}>{c.name} — {c.company || c.email}</option>)}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Title *</label>
                                        <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required placeholder="Project title"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Category</label>
                                        <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Web Application"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                </div>
                                <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Description</label>
                                    <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} placeholder="Project description…"
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60 resize-none" /></div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Status</label>
                                        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Phase</label>
                                        <input value={form.phase} onChange={e => setForm({ ...form, phase: e.target.value })} placeholder="Planning"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Progress %</label>
                                        <input type="number" min={0} max={100} value={form.progress} onChange={e => setForm({ ...form, progress: Number(e.target.value) })}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                </div>
                                <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Deadline</label>
                                    <input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium">Cancel</button>
                                    <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary disabled:opacity-50 flex items-center justify-center gap-2">
                                        {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={15} />}
                                        {saving ? 'Saving…' : (modal === 'create' ? 'Create' : 'Save')}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
                {modal === 'delete' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-sm p-6 text-center shadow-2xl">
                            <div className="w-14 h-14 rounded-full bg-red-500/15 border border-red-500/20 flex items-center justify-center mx-auto mb-4"><Trash2 size={24} className="text-red-400" /></div>
                            <h3 className="text-lg font-bold text-white mb-2">Delete Project?</h3>
                            <p className="text-gray-400 text-sm mb-6">Delete <strong className="text-white">{target?.title}</strong>? Cannot be undone.</p>
                            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                            <div className="flex gap-3">
                                <button onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium">Cancel</button>
                                <button onClick={del} disabled={saving} className="flex-1 py-2.5 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 disabled:opacity-50">{saving ? 'Deleting…' : 'Delete'}</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Invoices Tab ──────────────────────────────────────────────────────────────
const empty_inv = { clientId: '', invoiceNumber: '', project: '', description: '', amount: '', status: 'pending', dueDate: '' };

function InvoicesTab({ clients, selectedClient }) {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(empty_inv);
    const [target, setTarget] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const load = () => {
        setLoading(true);
        api.get('/client/admin/invoices').then(({ data }) => setInvoices(data.data || []))
            .catch(() => setInvoices([])).finally(() => setLoading(false));
    };
    useEffect(load, []);

    const filtered = invoices.filter(i => {
        const matchesClient = (!selectedClient || i.client?._id === selectedClient);
        const matchesSearch = i.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) || i.project?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' ? true : i.status === filter;
        return matchesClient && matchesSearch && matchesFilter;
    });

    const openCreate = () => { setForm({ ...empty_inv, clientId: selectedClient || '' }); setError(''); setModal('create'); };
    const openEdit = (i) => {
        setTarget(i);
        setForm({
            clientId: i.client?._id || i.client || '',
            invoiceNumber: i.invoiceNumber, project: i.project || '', description: i.description || '',
            amount: i.amount || '', status: i.status || 'pending',
            dueDate: i.dueDate ? i.dueDate.split('T')[0] : ''
        });
        setError(''); setModal('edit');
    };
    const openDelete = (i) => { setTarget(i); setModal('delete'); };
    const close = () => { setModal(null); setTarget(null); setError(''); };

    const save = async (e) => {
        e.preventDefault(); setSaving(true); setError('');
        try {
            const payload = { ...form, client: form.clientId };
            if (modal === 'create') await api.post('/client/admin/invoices', payload);
            else await api.put(`/client/admin/invoices/${target._id}`, payload);
            load(); close();
        } catch (err) { setError(err.response?.data?.message || 'Failed'); }
        finally { setSaving(false); }
    };

    const del = async () => {
        setSaving(true);
        try { await api.delete(`/client/admin/invoices/${target._id}`); load(); close(); }
        catch (err) { setError(err.response?.data?.message || 'Failed'); }
        finally { setSaving(false); }
    };

    const statColor = { paid: 'bg-green-500/15 text-green-400', pending: 'bg-yellow-500/15 text-yellow-400', overdue: 'bg-red-500/15 text-red-400' };

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <p className="text-gray-400 text-sm hidden sm:block">{filtered.length} invoices</p>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-auto"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search invoices..."
                            className="w-full sm:w-48 bg-dark-900 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-all" />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto overflow-x-auto">
                        {['All', 'paid', 'pending', 'overdue'].map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${filter === c ? 'bg-primary-500 text-white shadow-glow-primary' : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                    <button onClick={openCreate} className="flex-shrink-0 flex items-center justify-center gap-1.5 px-3 py-2 bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary hover:shadow-glow-pink"><Plus size={14} />New Invoice</button>
                </div>
            </div>
            <div className="bg-dark-900 border border-dark-700/50 rounded-2xl overflow-hidden">
                {loading ? <div className="p-6 space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-14 bg-dark-700 rounded-xl animate-pulse" />)}</div> :
                    filtered.length === 0 ? <div className="text-center py-16 text-gray-500"><DollarSign size={36} className="mx-auto mb-3 opacity-30" /><p>No invoices yet</p></div> :
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b border-dark-700 bg-dark-800/50"><tr className="text-gray-500 text-xs uppercase tracking-wider">
                                <th className="px-5 py-3 text-left">Invoice</th><th className="px-5 py-3 text-left">Client</th>
                                <th className="px-5 py-3 text-left">Project</th><th className="px-5 py-3 text-left">Amount</th>
                                <th className="px-5 py-3 text-left">Status</th><th className="px-5 py-3 text-left">Due</th>
                                <th className="px-5 py-3 text-right">Actions</th>
                            </tr></thead>
                            <tbody className="divide-y divide-dark-700/50">
                                {filtered.map(inv => (
                                    <tr key={inv._id} className="hover:bg-dark-700/30 transition-colors">
                                        <td className="px-5 py-3.5 text-white font-medium">{inv.invoiceNumber}</td>
                                        <td className="px-5 py-3.5 text-gray-400 text-xs">{inv.client?.name || '—'}</td>
                                        <td className="px-5 py-3.5 text-gray-400 text-xs">{inv.project || '—'}</td>
                                        <td className="px-5 py-3.5 text-white font-medium">₹{inv.amount?.toLocaleString()}</td>
                                        <td className="px-5 py-3.5"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statColor[inv.status] || 'bg-gray-500/15 text-gray-400'}`}>{inv.status}</span></td>
                                        <td className="px-5 py-3.5 text-gray-500 text-xs">{inv.dueDate ? new Date(inv.dueDate).toLocaleDateString() : '—'}</td>
                                        <td className="px-5 py-3.5"><div className="flex justify-end gap-2">
                                            <button onClick={() => openEdit(inv)} className="p-1.5 rounded-lg text-gray-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all"><Pencil size={13} /></button>
                                            <button onClick={() => openDelete(inv)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 size={13} /></button>
                                        </div></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>}
            </div>

            <AnimatePresence>
                {(modal === 'create' || modal === 'edit') && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
                            <div className="flex items-center justify-between p-6 border-b border-dark-600">
                                <h3 className="text-lg font-bold text-white">{modal === 'create' ? 'Create Invoice' : 'Edit Invoice'}</h3>
                                <button onClick={close} className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5"><X size={18} /></button>
                            </div>
                            <form onSubmit={save} className="p-6 space-y-4">
                                {error && <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 text-sm"><AlertCircle size={15} />{error}</div>}
                                <div>
                                    <label className="text-gray-300 text-xs font-medium block mb-1.5">Client *</label>
                                    <select value={form.clientId} onChange={e => setForm({ ...form, clientId: e.target.value })} required
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                        <option value="">Select client…</option>
                                        {clients.map(c => <option key={c._id} value={c._id}>{c.name} — {c.company || c.email}</option>)}
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Invoice # *</label>
                                        <input value={form.invoiceNumber} onChange={e => setForm({ ...form, invoiceNumber: e.target.value })} required placeholder="INV-2024-001"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Amount (₹) *</label>
                                        <input type="number" min={0} value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required placeholder="5000"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Project</label>
                                        <input value={form.project} onChange={e => setForm({ ...form, project: e.target.value })} placeholder="E-commerce Redesign"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Status</label>
                                        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                            {['pending', 'paid', 'overdue'].map(s => <option key={s} value={s}>{s}</option>)}
                                        </select></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Due Date</label>
                                        <input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Description</label>
                                        <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Phase 1 completion"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                </div>
                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium">Cancel</button>
                                    <button type="submit" disabled={saving} className="flex-1 py-2.5 bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary disabled:opacity-50 flex items-center justify-center gap-2">
                                        {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={15} />}
                                        {saving ? 'Saving…' : (modal === 'create' ? 'Create Invoice' : 'Save Invoice')}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}

                {modal === 'delete' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-sm p-6 text-center shadow-2xl">
                            <div className="w-14 h-14 rounded-full bg-red-500/15 border border-red-500/20 flex items-center justify-center mx-auto mb-4"><Trash2 size={24} className="text-red-400" /></div>
                            <h3 className="text-lg font-bold text-white mb-2">Delete Invoice?</h3>
                            <p className="text-gray-400 text-sm mb-6">Delete invoice <strong className="text-white">{target?.invoiceNumber}</strong>? Cannot be undone.</p>
                            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                            <div className="flex gap-3">
                                <button onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium">Cancel</button>
                                <button onClick={del} disabled={saving} className="flex-1 py-2.5 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 disabled:opacity-50">{saving ? 'Deleting…' : 'Delete'}</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Messages Tab ──────────────────────────────────────────────────────────────
function MessagesTab({ selectedClient }) {
    const [threads, setThreads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const [reply, setReply] = useState('');
    const [sending, setSending] = useState(false);

    const load = () => {
        setLoading(true);
        api.get('/client/admin/messages').then(({ data }) => {
            setThreads(data.data || []);
            if (data.data?.length && !selected) setSelected(data.data[0]);
        }).catch(() => setThreads([])).finally(() => setLoading(false));
    };
    useEffect(load, []);

    const filtered = threads.filter(t => (!selectedClient || t.client?._id === selectedClient));

    const sendReply = async () => {
        if (!reply.trim() || !selected) return;
        setSending(true);
        try {
            await api.post(`/client/admin/messages/${selected._id}/reply`, { text: reply });
            setReply('');
            load();
        } catch { } finally { setSending(false); }
    };

    const deleteThread = async (id, e) => {
        e.stopPropagation();
        if(!window.confirm('Delete this message thread entirely?')) return;
        try {
            await api.delete(`/client/admin/messages/${id}`);
            if(selected?._id === id) setSelected(null);
            load();
        } catch(err) { alert('Failed to delete thread'); }
    }

    return (
        <div className="flex gap-4 h-[500px]">
            {/* Thread List */}
            <div className="w-72 flex-shrink-0 bg-dark-900 border border-dark-700/50 rounded-2xl overflow-y-auto">
                {loading ? <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-dark-700 rounded-xl animate-pulse" />)}</div> :
                    filtered.length === 0 ? <div className="text-center py-10 text-gray-500 text-sm pt-20"><MessageSquare size={32} className="mx-auto mb-3 opacity-30" />No messages</div> :
                    filtered.map(t => (
                        <div key={t._id} className="relative group">
                            <button onClick={() => setSelected(t)} className={`w-full text-left px-4 py-3.5 border-b border-dark-700/50 hover:bg-dark-700/50 transition-colors ${selected?._id === t._id ? 'bg-dark-700/50' : ''}`}>
                                <div className="flex items-center justify-between mb-1">
                                    <p className="text-white text-sm font-medium truncate pr-4">{t.client?.name || 'Client'}</p>
                                    {t.adminUnread > 0 && <span className="w-5 h-5 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center flex-shrink-0 ml-2">{t.adminUnread}</span>}
                                </div>
                                <p className="text-gray-500 text-xs truncate pr-4">{t.subject}</p>
                            </button>
                            <button onClick={(e) => deleteThread(t._id, e)} className="absolute right-3 top-4 p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 text-red-500 rounded-md transition-all">
                                <Trash2 size={13} />
                            </button>
                        </div>
                    ))}
            </div>

            {/* Chat  */}
            <div className="flex-1 flex flex-col bg-dark-900 border border-dark-700/50 rounded-2xl overflow-hidden">
                {!selected ? <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">Select a conversation</div> : (
                    <>
                        <div className="px-5 py-4 border-b border-dark-700/50">
                            <p className="text-white font-medium">{selected.subject}</p>
                            <p className="text-gray-500 text-xs">{selected.client?.name} · {selected.client?.email}</p>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {(selected.messages || []).map((msg, i) => (
                                <div key={i} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${msg.sender === 'admin' ? 'bg-indigo-500/20 text-indigo-100 rounded-br-sm' : 'bg-dark-700 text-gray-200 rounded-bl-sm'}`}>
                                        <p>{msg.text}</p>
                                        <p className={`text-xs mt-1 ${msg.sender === 'admin' ? 'text-indigo-400' : 'text-gray-500'}`}>
                                            {msg.senderName} · {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-3 border-t border-dark-700/50 flex gap-2">
                            <input value={reply} onChange={e => setReply(e.target.value)} placeholder="Type a reply…" onKeyDown={e => e.key === 'Enter' && !e.shiftKey && !sending && sendReply()}
                                className="flex-1 bg-dark-800 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600" />
                            <button onClick={sendReply} disabled={sending || !reply.trim()} className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-sm font-medium disabled:opacity-50 transition-all">
                                {sending ? '…' : 'Send'}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

// ─── Main Page ──────────────────────────────────────────────────────────────────
const TABS = [
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'invoices', label: 'Invoices', icon: DollarSign },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
];

export default function ClientDataPage() {
    const [tab, setTab] = useState('projects');
    const [clients, setClients] = useState([]);
    const [selectedClient, setSelectedClient] = useState('');
    const [clientSearch, setClientSearch] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);

    useEffect(() => {
        api.get('/client/auth/all').then(({ data }) => setClients(data.data || [])).catch(() => { });
    }, []);

    const filteredClients = clients.filter(c => 
        c.name?.toLowerCase().includes(clientSearch.toLowerCase()) || 
        c.company?.toLowerCase().includes(clientSearch.toLowerCase())
    );

    const activeClientObj = clients.find(c => c._id === selectedClient);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">Client Portal Manager</h2>
                    <p className="text-gray-500 text-sm mt-1">Manage all client projects, invoices, and messages</p>
                </div>
                
                {/* Global Client Filter */}
                <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-400 font-medium">Filter by Client:</label>
                    <div className="relative">
                        <button 
                            onClick={() => setDropdownOpen(!dropdownOpen)} 
                            className="flex items-center justify-between flex-shrink-0 bg-dark-800 border border-dark-600 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-primary-500/50 min-w-[220px]"
                        >
                            <span className="truncate max-w-[150px]">
                                {activeClientObj ? `${activeClientObj.name} ${activeClientObj.company ? `(${activeClientObj.company})` : ''}` : 'All Clients'}
                            </span>
                            <ChevronDown size={14} className="text-gray-400 ml-2 flex-shrink-0" />
                        </button>

                        <AnimatePresence>
                            {dropdownOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                                    <motion.div 
                                        initial={{ opacity: 0, y: -5 }} 
                                        animate={{ opacity: 1, y: 0 }} 
                                        exit={{ opacity: 0, y: -5 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute right-0 sm:left-0 top-full mt-2 w-64 bg-dark-800 border border-dark-600 shadow-2xl rounded-xl z-50 overflow-hidden"
                                    >
                                        <div className="p-2 border-b border-dark-600 relative">
                                            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                            <input 
                                                autoFocus
                                                value={clientSearch} 
                                                onChange={e => setClientSearch(e.target.value)} 
                                                placeholder="Search clients..."
                                                className="w-full bg-dark-900 border border-dark-700 rounded-lg py-1.5 pl-8 pr-3 text-sm text-white focus:outline-none focus:border-primary-500/50"
                                            />
                                        </div>
                                        <div className="max-h-60 overflow-y-auto w-full py-1">
                                            <button 
                                                onClick={() => { setSelectedClient(''); setDropdownOpen(false); setClientSearch(''); }}
                                                className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${!selectedClient ? 'bg-primary-500/10 text-primary-400 font-medium' : 'text-gray-300 hover:bg-dark-700'}`}
                                            >
                                                All Clients
                                            </button>
                                            {filteredClients.map(c => (
                                                <button 
                                                    key={c._id}
                                                    onClick={() => { setSelectedClient(c._id); setDropdownOpen(false); setClientSearch(''); }}
                                                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors block truncate ${selectedClient === c._id ? 'bg-primary-500/10 text-primary-400 font-medium' : 'text-gray-300 hover:bg-dark-700'}`}
                                                >
                                                    {c.name} {c.company ? <span className="text-gray-500 opacity-70 ml-1">({c.company})</span> : ''}
                                                </button>
                                            ))}
                                            {filteredClients.length === 0 && (
                                                <div className="px-4 py-4 text-sm text-gray-500 text-center">No clients found</div>
                                            )}
                                        </div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-dark-800 border border-dark-700/50 rounded-xl p-1 w-fit">
                {TABS.map(t => {
                    const Icon = t.icon;
                    return (
                        <button key={t.id} onClick={() => setTab(t.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.id ? 'bg-primary-500/15 text-primary-300 border border-primary-500/30' : 'text-gray-400 hover:text-white'}`}>
                            <Icon size={15} />{t.label}
                        </button>
                    );
                })}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }}>
                    {tab === 'projects' && <ProjectsTab clients={clients} selectedClient={selectedClient} />}
                    {tab === 'invoices' && <InvoicesTab clients={clients} selectedClient={selectedClient} />}
                    {tab === 'messages' && <MessagesTab selectedClient={selectedClient} clients={clients} />}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
