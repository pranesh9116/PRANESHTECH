import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, CheckCircle, AlertCircle, Users, Eye, EyeOff } from 'lucide-react';
import api from '../api';

const BLANK = { name: '', role: '', image: '', color: '#5b6ef5', github: '#', linkedin: '#', twitter: '#', order: 0, isActive: true };

function MemberModal({ member, onClose, onSaved }) {
    const [form, setForm] = useState(member || BLANK);
    const [saving, setSaving] = useState(false);
    const [err, setErr] = useState('');

    const save = async (e) => {
        e.preventDefault(); setErr(''); setSaving(true);
        try {
            if (form._id) {
                const { data } = await api.put(`/site/team/${form._id}`, form);
                onSaved(data.data, 'update');
            } else {
                const { data } = await api.post('/site/team', form);
                onSaved(data.data, 'create');
            }
            onClose();
        } catch (e) { setErr(e.response?.data?.message || 'Save failed'); }
        finally { setSaving(false); }
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-dark-800 border border-dark-700/50 rounded-2xl shadow-2xl w-full max-w-lg p-6 space-y-4" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold text-lg">{form._id ? 'Edit' : 'Add'} Team Member</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20} /></button>
                </div>
                {err && <div className="flex gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2"><AlertCircle size={15} />{err}</div>}
                <form onSubmit={save} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Name *</label>
                            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Role / Title *</label>
                            <input required value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 mb-1 block">Photo URL</label>
                        <input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://..." className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">GitHub URL</label>
                            <input value={form.github} onChange={e => setForm({ ...form, github: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">LinkedIn URL</label>
                            <input value={form.linkedin} onChange={e => setForm({ ...form, linkedin: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Twitter URL</label>
                            <input value={form.twitter} onChange={e => setForm({ ...form, twitter: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Accent Color</label>
                            <div className="flex gap-2 items-center">
                                <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} className="w-10 h-9 rounded-lg border border-dark-600 bg-dark-900 cursor-pointer" />
                                <span className="text-gray-400 text-xs font-mono">{form.color}</span>
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Display Order</label>
                            <input type="number" value={form.order} onChange={e => setForm({ ...form, order: +e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-300">
                        <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4" />
                        Show on website
                    </label>
                    <button type="submit" disabled={saving} className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-btn-gradient text-white font-medium rounded-xl text-sm transition-all disabled:opacity-50">
                        <Save size={15} />{saving ? 'Saving…' : 'Save Member'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}

export default function TeamPage() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null); // null | 'new' | member object
    const [deleting, setDeleting] = useState(null);
    const [toast, setToast] = useState('');

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

    useEffect(() => {
        api.get('/site/team/all')
            .then(({ data }) => setMembers(data.data || []))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const onSaved = (member, type) => {
        setMembers(prev => type === 'create' ? [...prev, member] : prev.map(m => m._id === member._id ? member : m));
        showToast(type === 'create' ? 'Member added!' : 'Member updated!');
    };

    const toggleActive = async (member) => {
        try {
            const { data } = await api.put(`/site/team/${member._id}`, { isActive: !member.isActive });
            setMembers(prev => prev.map(m => m._id === member._id ? data.data : m));
        } catch { }
    };

    const deleteMember = async (id) => {
        setDeleting(id);
        try {
            await api.delete(`/site/team/${id}`);
            setMembers(prev => prev.filter(m => m._id !== id));
            showToast('Member deleted.');
        } catch { }
        finally { setDeleting(null); }
    };

    if (loading) return <div className="animate-pulse space-y-3 pt-4">{[...Array(3)].map((_, i) => <div key={i} className="h-16 bg-dark-800 rounded-2xl" />)}</div>;

    return (
        <div className="space-y-5 pt-2">
            {toast && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-2.5">
                    <CheckCircle size={15} />{toast}
                </motion.div>
            )}

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-400 text-sm"><Users size={16} />{members.length} member{members.length !== 1 ? 's' : ''}</div>
                <button onClick={() => setModal('new')} className="flex items-center gap-2 px-4 py-2 bg-btn-gradient text-white text-sm font-medium rounded-xl shadow-glow-primary hover:shadow-glow-pink transition-all">
                    <Plus size={15} /> Add Member
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                <AnimatePresence>
                    {members.map(member => (
                        <motion.div key={member._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: member.isActive ? 1 : 0.5, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-dark-800 border border-dark-700/50 rounded-2xl p-4 flex flex-col items-center text-center relative overflow-hidden group">
                            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: member.color }} />
                            <div className="w-16 h-16 rounded-full overflow-hidden mb-3 border-2 border-dark-700 mt-2 flex-shrink-0">
                                {member.image ? <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                    : <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg" style={{ background: member.color }}>{member.name?.[0]}</div>}
                            </div>
                            <p className="font-semibold text-white text-sm">{member.name}</p>
                            <p className="text-xs mt-0.5 mb-3" style={{ color: member.color + 'bb' }}>{member.role}</p>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => toggleActive(member)} title={member.isActive ? 'Hide from site' : 'Show on site'}
                                    className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-white text-xs">
                                    {member.isActive ? <Eye size={14} /> : <EyeOff size={14} />}
                                </button>
                                <button onClick={() => setModal(member)} className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-primary-400">
                                    <Pencil size={14} />
                                </button>
                                <button onClick={() => deleteMember(member._id)} disabled={deleting === member._id} className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-red-400">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {members.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500">No team members yet. Click "Add Member" to get started.</div>
                )}
            </div>

            <AnimatePresence>
                {modal && <MemberModal member={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSaved={onSaved} />}
            </AnimatePresence>
        </div>
    );
}
