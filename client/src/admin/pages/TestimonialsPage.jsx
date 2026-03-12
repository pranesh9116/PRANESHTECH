import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, CheckCircle, AlertCircle, Star, Eye, EyeOff } from 'lucide-react';
import api from '../api';

const BLANK = { name: '', role: '', avatar: '', rating: 5, text: '', color: '#5b6ef5', order: 0, isActive: true };

function TestimonialModal({ item, onClose, onSaved }) {
    const [form, setForm] = useState(item || BLANK);
    const [saving, setSaving] = useState(false);
    const [err, setErr] = useState('');

    const save = async (e) => {
        e.preventDefault(); setErr(''); setSaving(true);
        try {
            if (form._id) {
                const { data } = await api.put(`/site/testimonials/${form._id}`, form);
                onSaved(data.data, 'update');
            } else {
                const { data } = await api.post('/site/testimonials', form);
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
                    <h3 className="text-white font-bold text-lg">{form._id ? 'Edit' : 'Add'} Testimonial</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20} /></button>
                </div>
                {err && <div className="flex gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2"><AlertCircle size={15} />{err}</div>}
                <form onSubmit={save} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Client Name *</label>
                            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Role / Company *</label>
                            <input required value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Initials / Avatar</label>
                            <input value={form.avatar} placeholder="e.g. SJ" onChange={e => setForm({ ...form, avatar: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Rating (1-5)</label>
                            <input type="number" min={1} max={5} value={form.rating} onChange={e => setForm({ ...form, rating: Math.min(5, Math.max(1, +e.target.value)) })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 mb-1 block">Testimonial Text *</label>
                        <textarea required rows={4} value={form.text} onChange={e => setForm({ ...form, text: e.target.value })} className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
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
                        <Save size={15} />{saving ? 'Saving…' : 'Save Testimonial'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}

export default function TestimonialsPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);
    const [toast, setToast] = useState('');

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

    useEffect(() => {
        api.get('/site/testimonials/all')
            .then(({ data }) => setItems(data.data || []))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const onSaved = (item, type) => {
        setItems(prev => type === 'create' ? [...prev, item] : prev.map(i => i._id === item._id ? item : i));
        showToast(type === 'create' ? 'Testimonial added!' : 'Testimonial updated!');
    };

    const toggleActive = async (item) => {
        try {
            const { data } = await api.put(`/site/testimonials/${item._id}`, { isActive: !item.isActive });
            setItems(prev => prev.map(i => i._id === item._id ? data.data : i));
        } catch { }
    };

    const deleteItem = async (id) => {
        try {
            await api.delete(`/site/testimonials/${id}`);
            setItems(prev => prev.filter(i => i._id !== id));
            showToast('Testimonial deleted.');
        } catch { }
    };

    if (loading) return <div className="animate-pulse space-y-3 pt-4">{[...Array(3)].map((_, i) => <div key={i} className="h-20 bg-dark-800 rounded-2xl" />)}</div>;

    return (
        <div className="space-y-5 pt-2">
            {toast && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-2.5">
                    <CheckCircle size={15} />{toast}
                </motion.div>
            )}
            <div className="flex items-center justify-between">
                <p className="text-gray-400 text-sm">{items.length} testimonial{items.length !== 1 ? 's' : ''}</p>
                <button onClick={() => setModal('new')} className="flex items-center gap-2 px-4 py-2 bg-btn-gradient text-white text-sm font-medium rounded-xl shadow-glow-primary hover:shadow-glow-pink transition-all">
                    <Plus size={15} /> Add Testimonial
                </button>
            </div>

            <div className="space-y-3">
                <AnimatePresence>
                    {items.map(item => (
                        <motion.div key={item._id} layout initial={{ opacity: 0 }} animate={{ opacity: item.isActive ? 1 : 0.5 }} exit={{ opacity: 0 }}
                            className="bg-dark-800 border border-dark-700/50 rounded-2xl p-5 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}60)` }}>
                                {item.avatar || item.name?.[0]}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold text-white text-sm">{item.name}</span>
                                    <span className="text-gray-500 text-xs">—</span>
                                    <span className="text-gray-400 text-xs">{item.role}</span>
                                    <div className="flex gap-0.5 ml-auto">
                                        {[...Array(item.rating)].map((_, i) => <Star key={i} size={10} className="fill-yellow-400 text-yellow-400" />)}
                                    </div>
                                </div>
                                <p className="text-gray-400 text-sm line-clamp-2">"{item.text}"</p>
                            </div>
                            <div className="flex gap-2 flex-shrink-0">
                                <button onClick={() => toggleActive(item)} className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-white" title={item.isActive ? 'Hide' : 'Show'}>
                                    {item.isActive ? <Eye size={14} /> : <EyeOff size={14} />}
                                </button>
                                <button onClick={() => setModal(item)} className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-primary-400"><Pencil size={14} /></button>
                                <button onClick={() => deleteItem(item._id)} className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-red-400"><Trash2 size={14} /></button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {items.length === 0 && <div className="text-center py-12 text-gray-500">No testimonials yet. Add your first client review!</div>}
            </div>

            <AnimatePresence>
                {modal && <TestimonialModal item={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSaved={onSaved} />}
            </AnimatePresence>
        </div>
    );
}
