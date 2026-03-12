import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus, Search, Pencil, Trash2, X, Check, AlertCircle, Briefcase, FolderKanban
} from 'lucide-react';
import api from '../api';

const PHASES = ['Wireframing', 'Development', 'Testing', 'Deployment'];
const STATUSES = ['in-progress', 'in-review', 'changes-requested', 'approved'];

const statusStyles = {
    'in-review': { cls: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20', label: 'In Review' },
    'changes-requested': { cls: 'bg-red-500/15 text-red-400 border-red-500/20', label: 'Changes Requested' },
    'approved': { cls: 'bg-green-500/15 text-green-400 border-green-500/20', label: 'Approved' },
    'in-progress': { cls: 'bg-blue-500/15 text-blue-400 border-blue-500/20', label: 'In Progress' },
};

const empty = { project: '', employee: '', instructions: '', deadline: '', status: 'in-progress', phase: 'Wireframing', tasks: [] };

function PhaseBar({ phase }) {
    const idx = PHASES.indexOf(phase) >= 0 ? PHASES.indexOf(phase) : 0;
    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-400 font-medium">Current Phase</p>
                <span className="text-xs font-semibold text-primary-400">{phase || PHASES[0]}</span>
            </div>
            <div className="flex gap-1.5">
                {PHASES.map((p, i) => (
                    <div key={p} className="flex-1 relative">
                        <div className={`h-1.5 rounded-full transition-all duration-500 ${i <= idx ? 'bg-btn-gradient shadow-glow-primary/30' : 'bg-dark-600'}`} />
                        <p className={`text-[9px] mt-1 text-center truncate ${i === idx ? 'text-primary-400 font-semibold' : i < idx ? 'text-gray-500' : 'text-gray-600'}`}>{p}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function EmployeeDataPage() {
    const [assignments, setAssignments] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [projects, setProjects] = useState([]);
    
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(empty);
    const [target, setTarget] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const loadData = async () => {
        setLoading(true);
        try {
            const [assData, empData, projData] = await Promise.all([
                api.get('/employee/assignments'),
                api.get('/employee/list'),
                api.get('/client/admin/projects')
            ]);
            setAssignments(assData.data?.data || []);
            setEmployees(empData.data?.data || []);
            setProjects(projData.data?.data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadData(); }, []);

    const filtered = assignments.filter(a => {
        const matchesSearch = a.project?.title?.toLowerCase().includes(search.toLowerCase()) || a.employee?.name?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' ? true : a.status === filter;
        return matchesSearch && matchesFilter;
    });

    const openCreate = () => { setForm(empty); setError(''); setModal('create'); };
    const openEdit = (a) => {
        setTarget(a);
        setForm({
            project: a.project?._id || a.project || '',
            employee: a.employee?._id || a.employee || '',
            instructions: a.instructions || '',
            status: a.status || 'in-progress',
            deadline: a.deadline ? a.deadline.split('T')[0] : '',
            phase: a.phase || 'Wireframing',
            tasks: a.tasks || []
        });
        setError(''); setModal('edit');
    };
    const openDelete = (a) => { setTarget(a); setModal('delete'); };
    const close = () => { setModal(null); setTarget(null); setError(''); };

    const save = async (e) => {
        e.preventDefault(); setSaving(true); setError('');
        try {
            const payload = { ...form };
            if (modal === 'create') await api.post('/employee/assignments', payload);
            else await api.put(`/employee/assignments/${target._id}`, payload);
            loadData(); close();
        } catch (err) { setError(err.response?.data?.message || 'Failed to save tasks'); }
        finally { setSaving(false); }
    };

    const del = async () => {
        setSaving(true);
        try { await api.delete(`/employee/assignments/${target._id}`); loadData(); close(); }
        catch (err) { setError(err.response?.data?.message || 'Failed to delete'); }
        finally { setSaving(false); }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">Employee Tasks</h2>
                    <p className="text-gray-500 text-sm mt-1">Manage, assign, and track employee project developments.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
                    <div className="relative w-full sm:w-auto">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search assignments..."
                            className="w-full sm:w-52 bg-dark-800 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-all" />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                        {['All', ...STATUSES].map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${filter === c ? 'bg-primary-500 text-white shadow-glow-primary' : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'}`}>
                                {c === 'All' ? 'All' : statusStyles[c]?.label}
                            </button>
                        ))}
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={openCreate}
                        className="flex flex-shrink-0 items-center justify-center gap-2 px-4 py-2 w-full sm:w-auto bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary hover:shadow-glow-pink transition-all">
                        <Plus size={16} /> Assign Task
                    </motion.button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'In Progress', count: assignments.filter(a => a.status === 'in-progress' || !a.status).length, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
                    { label: 'In Review', count: assignments.filter(a => a.status === 'in-review').length, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
                    { label: 'Changes Req.', count: assignments.filter(a => a.status === 'changes-requested').length, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
                    { label: 'Approved', count: assignments.filter(a => a.status === 'approved').length, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
                ].map(stat => (
                    <div key={stat.label} className={`rounded-xl border p-4 ${stat.bg}`}>
                        <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="mt-4">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse shadow-glow-primary" />
                    <h3 className="text-white font-semibold text-lg">Active Assignments</h3>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        {[...Array(4)].map((_, i) => <div key={i} className="h-64 bg-dark-800 rounded-2xl animate-pulse" />)}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-16 bg-dark-800/60 border border-dark-700/50 rounded-2xl">
                        <FolderKanban size={48} className="mx-auto mb-4 text-gray-600" />
                        <p className="text-gray-400 font-semibold">No assignments found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        {filtered.map(a => {
                            const statusStyle = statusStyles[a.status] || statusStyles['in-progress'];
                            return (
                                <motion.div key={a._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                    className="bg-dark-800/80 backdrop-blur-sm border border-dark-700/60 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all flex flex-col group relative"
                                >
                                    <div className="h-0.5 bg-btn-gradient" />
                                    
                                    <div className="absolute top-5 right-5 flex gap-2">
                                        <button onClick={() => openEdit(a)} className="w-8 h-8 rounded-lg bg-dark-700/80 hover:bg-primary-500/20 text-gray-400 hover:text-primary-400 flex items-center justify-center transition-all">
                                            <Pencil size={14} />
                                        </button>
                                        <button onClick={() => openDelete(a)} className="w-8 h-8 rounded-lg bg-dark-700/80 hover:bg-red-500/20 text-gray-400 hover:text-red-400 flex items-center justify-center transition-all">
                                            <Trash2 size={14} />
                                        </button>
                                    </div>

                                    <div className="p-6 flex-1 flex flex-col pt-7">
                                        <div className="mb-4">
                                            <h3 className="text-white font-bold text-xl tracking-tight">{a.project?.title || 'Unknown Project'}</h3>
                                            <p className="text-gray-500 text-xs mt-0.5">Assigned to: <span className="text-gray-300 font-medium">{a.employee?.name || '—'}</span></p>
                                        </div>
                                        
                                        <span className={`text-xs font-semibold px-3 py-1 rounded-full border w-fit mb-5 ${statusStyle.cls}`}>
                                            {statusStyle.label}
                                        </span>

                                        <div className="mb-5 flex-1">
                                            <PhaseBar phase={a.phase || 'Wireframing'} />
                                        </div>
                                        
                                        <div className="border-t border-dark-700 pt-4 flex justify-between items-center text-xs text-gray-500">
                                            <div className="flex gap-4">
                                                <span>Deadline: <strong className="text-gray-300">{a.deadline ? new Date(a.deadline).toLocaleDateString() : '—'}</strong></span>
                                            </div>
                                            <span className="text-gray-600">Updated {new Date(a.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>

            <AnimatePresence>
                {(modal === 'create' || modal === 'edit') && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-xl shadow-2xl max-h-[90vh] flex flex-col">
                            <div className="flex items-center justify-between p-6 border-b border-dark-600 flex-shrink-0">
                                <h3 className="text-lg font-bold text-white">{modal === 'create' ? 'Assign Task' : 'Edit Assignment'}</h3>
                                <button onClick={close} className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5"><X size={18} /></button>
                            </div>
                            <div className="p-6 overflow-y-auto space-y-4">
                                {error && <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 text-sm"><AlertCircle size={15} />{error}</div>}
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Project *</label>
                                        <select value={form.project} onChange={e => setForm({ ...form, project: e.target.value })} required
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                            <option value="">Select project...</option>
                                            {projects.map(p => <option key={p._id} value={p._id}>{p.title}</option>)}
                                        </select></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Employee *</label>
                                        <select value={form.employee} onChange={e => setForm({ ...form, employee: e.target.value })} required
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                            <option value="">Select employee...</option>
                                            {employees.map(e => <option key={e._id} value={e._id}>{e.name} ({e.jobTitle || 'Dev'})</option>)}
                                        </select></div>
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Phase</label>
                                        <select value={form.phase} onChange={e => setForm({ ...form, phase: e.target.value })}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                            {PHASES.map(p => <option key={p} value={p}>{p}</option>)}
                                        </select></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Status</label>
                                        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60">
                                            {STATUSES.map(s => <option key={s} value={s}>{statusStyles[s]?.label}</option>)}
                                        </select></div>
                                    <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Deadline</label>
                                        <input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60" /></div>
                                </div>
                                <div><label className="text-gray-300 text-xs font-medium block mb-1.5">Instructions</label>
                                    <textarea rows={3} value={form.instructions} onChange={e => setForm({ ...form, instructions: e.target.value })}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/60 resize-none" placeholder="Provide details..." /></div>
                                
                                <div className="border border-dark-600 rounded-xl p-4 bg-dark-900">
                                    <div className="flex items-center justify-between mb-3">
                                        <label className="text-gray-300 text-sm font-medium">To-Do Tasks</label>
                                        <button type="button" onClick={() => setForm(f => ({ ...f, tasks: [...f.tasks, { title: '', completed: false }] }))}
                                            className="text-primary-400 hover:text-primary-300 text-xs flex items-center gap-1">+ Add Task</button>
                                    </div>
                                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                                        {form.tasks.map((task, idx) => (
                                            <div key={idx} className="flex gap-2 items-center">
                                                <input type="checkbox" checked={task.completed} onChange={e => {
                                                    const t = [...form.tasks]; t[idx].completed = e.target.checked; setForm({ ...form, tasks: t });
                                                }} className="w-4 h-4 rounded border-dark-500 bg-dark-800 checked:bg-primary-500 text-primary-500 focus:ring-primary-500/30" />
                                                <input value={task.title} onChange={e => {
                                                    const t = [...form.tasks]; t[idx].title = e.target.value; setForm({ ...form, tasks: t });
                                                }} placeholder="Task title..." className="flex-1 bg-dark-800 border fill-none border-dark-600 rounded-lg px-2 py-1.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                                                <button type="button" onClick={() => {
                                                    const t = form.tasks.filter((_, i) => i !== idx); setForm({ ...form, tasks: t });
                                                }} className="text-gray-500 hover:text-red-400 p-1"><X size={14} /></button>
                                            </div>
                                        ))}
                                        {form.tasks.length === 0 && <p className="text-gray-500 text-xs italic">No specific tasks added.</p>}
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 border-t border-dark-600 flex gap-3 flex-shrink-0">
                                <button type="button" onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium hover:bg-dark-600 transition-all">Cancel</button>
                                <button type="button" onClick={save} disabled={saving} className="flex-1 py-2.5 bg-btn-gradient rounded-xl text-white text-sm font-semibold shadow-glow-primary hover:shadow-glow-pink disabled:opacity-50 transition-all flex items-center justify-center gap-2">
                                    {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={15} />} Save Assignment
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
                
                {modal === 'delete' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-dark-800 border border-dark-600 rounded-2xl w-full max-w-sm p-6 text-center shadow-2xl">
                            <div className="w-14 h-14 rounded-full bg-red-500/15 border border-red-500/20 flex items-center justify-center mx-auto mb-4"><Trash2 size={24} className="text-red-400" /></div>
                            <h3 className="text-lg font-bold text-white mb-2">Delete Assignment?</h3>
                            <p className="text-gray-400 text-sm mb-6">Are you sure you want to remove this assignment? Cannot be undone.</p>
                            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                            <div className="flex gap-3">
                                <button onClick={close} className="flex-1 py-2.5 bg-dark-700 rounded-xl text-gray-300 text-sm font-medium">Cancel</button>
                                <button onClick={del} disabled={saving} className="flex-1 py-2.5 bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 disabled:opacity-50 transition-all">{saving ? 'Deleting…' : 'Delete'}</button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
