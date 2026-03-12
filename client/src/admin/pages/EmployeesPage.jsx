import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Pencil, Trash2, X, Check, AlertCircle,
    UserCheck, UserX, Eye, EyeOff, ChevronDown
} from 'lucide-react';
import api from '../api';

const SKILLS = ['React', 'Node.js', 'MongoDB', 'Python', 'PHP', 'Laravel', 'Vue', 'Angular', 'DevOps', 'UI/UX', 'AWS', 'Docker'];
const AVAIL = ['available', 'busy', 'on-leave'];

function Badge({ val }) {
    const map = {
        available: 'bg-green-500/15 text-green-400 border-green-500/20',
        busy: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
        'on-leave': 'bg-red-500/15 text-red-400 border-red-500/20',
    };
    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${map[val] || 'bg-gray-500/15 text-gray-400'}`}>
            {val}
        </span>
    );
}

const empty = { name: '', email: '', password: '', jobTitle: 'Developer', skills: [], availability: 'available', isActive: true };

export default function EmployeesPage() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [modal, setModal] = useState(null); // null | 'create' | 'edit' | 'delete'
    const [form, setForm] = useState(empty);
    const [target, setTarget] = useState(null);
    const [showPw, setShowPw] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const load = () => {
        setLoading(true);
        api.get('/employee/auth/list').then(({ data }) => setEmployees(data.data || []))
            .catch(() => setEmployees([]))
            .finally(() => setLoading(false));
    };
    useEffect(load, []);

    const filtered = employees.filter(e => {
        const matchesSearch = e.name?.toLowerCase().includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase()) || e.jobTitle?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' ? true : (filter === 'Active' ? e.isActive : !e.isActive);
        return matchesSearch && matchesFilter;
    });

    const openCreate = () => { setForm(empty); setError(''); setModal('create'); };
    const openEdit = (e) => {
        setTarget(e);
        setForm({ name: e.name, email: e.email, password: '', jobTitle: e.jobTitle || '', skills: e.skills || [], availability: e.availability || 'available', isActive: e.isActive });
        setError('');
        setModal('edit');
    };
    const openDelete = (e) => { setTarget(e); setModal('delete'); };
    const close = () => { setModal(null); setTarget(null); setError(''); };

    const toggleSkill = (skill) => {
        setForm(f => ({
            ...f,
            skills: f.skills.includes(skill) ? f.skills.filter(s => s !== skill) : [...f.skills, skill]
        }));
    };

    const save = async (e) => {
        e.preventDefault(); setSaving(true); setError('');
        try {
            const payload = { ...form };
            if (!payload.password) delete payload.password;

            if (modal === 'create') {
                await api.post('/employee/auth/create', payload);
            } else {
                await api.put(`/employee/auth/${target._id}`, payload);
            }
            load(); close();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save');
        } finally { setSaving(false); }
    };

    const deleteEmployee = async () => {
        setSaving(true);
        try {
            await api.delete(`/employee/auth/${target._id}`);
            load(); close();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete');
        } finally { setSaving(false); }
    };

    const toggleActive = async (emp) => {
        try {
            await api.put(`/employee/auth/${emp._id}`, { isActive: !emp.isActive });
            // Optimistic update — no need to reload entire list
            setEmployees(prev => prev.map(e => e._id === emp._id ? { ...e, isActive: !e.isActive } : e));
        } catch { }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">Employees</h2>
                    <p className="text-gray-500 text-sm mt-1">{filtered.length} team members</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
                    <div className="relative w-full sm:w-auto">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search employees..."
                            className="w-full sm:w-52 bg-dark-800 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-all" />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        {['All', 'Active', 'Inactive'].map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${filter === c ? 'bg-primary-500 text-white shadow-glow-primary' : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        onClick={openCreate}
                        className="flex flex-shrink-0 items-center justify-center gap-2 px-4 py-2 w-full sm:w-auto bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary hover:shadow-glow-pink transition-all">
                        <Plus size={16} /> Add Employee
                    </motion.button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-dark-800 border border-dark-700/50 rounded-2xl overflow-hidden shadow-card">
                {loading ? (
                    <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-14 bg-dark-700 rounded-xl animate-pulse" />)}</div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-lg font-medium">No employees found</p>
                        <p className="text-sm mt-1">Start by adding a new team member</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b border-dark-600 bg-dark-900/50">
                                <tr className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                                    <th className="px-5 py-4 text-left">Employee</th>
                                    <th className="px-5 py-4 text-left">Job Title</th>
                                    <th className="px-5 py-4 text-left">Skills</th>
                                    <th className="px-5 py-4 text-left">Status</th>
                                    <th className="px-5 py-4 text-left">Active</th>
                                    <th className="px-5 py-4 text-left">Joined</th>
                                    <th className="px-5 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dark-700">
                                {filtered.map(emp => (
                                    <motion.tr key={emp._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                        className="hover:bg-dark-700/40 transition-colors group">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-btn-gradient flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-glow-primary">
                                                    {emp.name?.[0]?.toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-white font-medium">{emp.name}</p>
                                                    <p className="text-gray-500 text-xs">{emp.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-gray-300">{emp.jobTitle || '—'}</td>
                                        <td className="px-5 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {(emp.skills || []).slice(0, 3).map(s => (
                                                    <span key={s} className="px-2 py-0.5 bg-primary-500/10 text-primary-400 border border-primary-500/20 rounded-full text-xs">{s}</span>
                                                ))}
                                                {(emp.skills || []).length > 3 && <span className="text-xs text-gray-500">+{emp.skills.length - 3}</span>}
                                            </div>
                                        </td>
                                        <td className="px-5 py-4"><Badge val={emp.availability} /></td>
                                        <td className="px-5 py-4">
                                            <button onClick={() => toggleActive(emp)}
                                                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${emp.isActive ? 'bg-green-500/10 text-green-400 hover:bg-red-500/10 hover:text-red-400' : 'bg-red-500/10 text-red-400 hover:bg-green-500/10 hover:text-green-400'}`}>
                                                {emp.isActive ? <><UserCheck size={12} />Active</> : <><UserX size={12} />Inactive</>}
                                            </button>
                                        </td>
                                        <td className="px-5 py-4 text-gray-500 text-xs">{new Date(emp.createdAt).toLocaleDateString()}</td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => openEdit(emp)} className="p-2 rounded-lg text-gray-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all"><Pencil size={14} /></button>
                                                <button onClick={() => openDelete(emp)} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 size={14} /></button>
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
                                <h3 className="text-lg font-bold text-white">{modal === 'create' ? 'Add Employee' : 'Edit Employee'}</h3>
                                <button onClick={close} className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5"><X size={18} /></button>
                            </div>
                            <form onSubmit={save} className="p-6 space-y-4">
                                {error && <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 text-sm"><AlertCircle size={15} />{error}</div>}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-gray-300 text-xs font-medium block mb-1.5">Full Name *</label>
                                        <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="Jane Doe"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20" />
                                    </div>
                                    <div>
                                        <label className="text-gray-300 text-xs font-medium block mb-1.5">Email *</label>
                                        <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required placeholder="jane@praneshtech.in"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-gray-300 text-xs font-medium block mb-1.5">{modal === 'edit' ? 'New Password (leave blank)' : 'Password *'}</label>
                                        <div className="relative">
                                            <input type={showPw ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                                                required={modal === 'create'} placeholder="••••••••" minLength={8}
                                                className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 pl-3 pr-9 text-white text-sm focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20" />
                                            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                                                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-gray-300 text-xs font-medium block mb-1.5">Job Title</label>
                                        <input value={form.jobTitle} onChange={e => setForm({ ...form, jobTitle: e.target.value })} placeholder="Developer"
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20" />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-gray-300 text-xs font-medium block mb-1.5">Availability</label>
                                    <select value={form.availability} onChange={e => setForm({ ...form, availability: e.target.value })}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                        {AVAIL.map(a => <option key={a} value={a}>{a}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-gray-300 text-xs font-medium block mb-2">Skills</label>
                                    <div className="flex flex-wrap gap-2">
                                        {SKILLS.map(s => (
                                            <button type="button" key={s} onClick={() => toggleSkill(s)}
                                                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${form.skills.includes(s) ? 'bg-primary-500/20 text-primary-300 border-primary-500/40' : 'bg-dark-700 text-gray-400 border-dark-600 hover:border-primary-500/30'}`}>
                                                {s}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                {modal === 'edit' && (
                                    <div className="flex items-center gap-3">
                                        <button type="button" onClick={() => setForm({ ...form, isActive: !form.isActive })}
                                            className={`w-10 h-6 rounded-full transition-all ${form.isActive ? 'bg-green-500' : 'bg-dark-600'} relative`}>
                                            <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${form.isActive ? 'left-4' : 'left-0.5'}`} />
                                        </button>
                                        <span className="text-gray-300 text-sm">{form.isActive ? 'Active' : 'Inactive'}</span>
                                    </div>
                                )}
                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium hover:bg-dark-600 transition-all">Cancel</button>
                                    <button type="submit" disabled={saving}
                                        className="flex-1 py-2.5 bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary disabled:opacity-50 transition-all flex items-center justify-center gap-2">
                                        {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={15} />}
                                        {saving ? 'Saving…' : (modal === 'create' ? 'Add Employee' : 'Save Changes')}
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
                            <h3 className="text-lg font-bold text-white mb-2">Delete Employee?</h3>
                            <p className="text-gray-400 text-sm mb-6">Are you sure you want to remove <strong className="text-white">{target?.name}</strong>? This action cannot be undone.</p>
                            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                            <div className="flex gap-3">
                                <button onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium hover:bg-dark-600">Cancel</button>
                                <button onClick={deleteEmployee} disabled={saving}
                                    className="flex-1 py-2.5 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 disabled:opacity-50 transition-all">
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
