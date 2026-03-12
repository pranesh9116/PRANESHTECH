import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Pencil, X, Save, Search } from 'lucide-react';
import api from '../api';

const EMPTY = { title: '', description: '', icon: 'Globe', isActive: true, order: 0 };

export default function ServicesPage() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);   // null | 'add' | item
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    const fetch = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/services');
            setServices(data.data || []);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetch(); }, []);

    const openAdd = () => { setForm(EMPTY); setModal('add'); setError(''); };
    const openEdit = (s) => { setForm(s); setModal(s); setError(''); };

    const save = async () => {
        setSaving(true); setError('');
        try {
            if (modal === 'add') {
                await api.post('/services', form);
            } else {
                await api.put(`/services/${form._id}`, form);
            }
            setModal(null);
            fetch();
        } catch (e) {
            setError(e.response?.data?.message || 'Failed to save');
        } finally { setSaving(false); }
    };

    const remove = async (id) => {
        if (!window.confirm('Delete this service?')) return;
        await api.delete(`/services/${id}`);
        fetch();
    };

    const filtered = services.filter(s => {
        const matchesSearch = s.title?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' ? true : (filter === 'Active' ? s.isActive : !s.isActive);
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Services</h2>
                    <p className="text-gray-500 text-sm mt-1">{filtered.length} services shown</p>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-auto">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search services..."
                            className="w-full sm:w-56 bg-dark-800 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-all" />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        {['All', 'Active', 'Hidden'].map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${filter === c ? 'bg-primary-500 text-white shadow-glow-primary' : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                    <button onClick={openAdd} className="flex flex-shrink-0 items-center gap-2 px-4 py-2 bg-btn-gradient shadow-glow-primary hover:shadow-glow-pink text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all">
                        <Plus size={16} /> Add Service
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {[...Array(6)].map((_, i) => <div key={i} className="h-36 bg-dark-800 rounded-2xl animate-pulse" />)}
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-16 text-gray-500">No services found.</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filtered.map((s, i) => (
                        <motion.div
                            key={s._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.04 }}
                            className="bg-dark-800 border border-dark-700/50 shadow-card hover:shadow-card-hover rounded-2xl p-6 relative group transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <h3 className="font-semibold text-white text-base">{s.title}</h3>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${s.isActive ? 'bg-green-500/15 text-green-400' : 'bg-gray-500/15 text-gray-400'}`}>
                                    {s.isActive ? 'Active' : 'Hidden'}
                                </span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{s.description}</p>
                            <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => openEdit(s)} className="flex items-center gap-1 text-xs px-3 py-1.5 bg-dark-700 border border-dark-600 text-gray-300 rounded-lg hover:text-primary-400 hover:border-primary-500/30 transition-all">
                                    <Pencil size={13} /> Edit
                                </button>
                                <button onClick={() => remove(s._id)} className="flex items-center gap-1 text-xs px-3 py-1.5 bg-dark-700 border border-dark-600 text-gray-300 rounded-lg hover:text-red-400 hover:border-red-500/30 transition-all">
                                    <Trash2 size={13} /> Delete
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="bg-dark-800 border border-dark-600 shadow-card hover:shadow-card-hover overflow-hidden rounded-2xl p-8 w-full max-w-md relative"
                    >
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-900/10 rounded-full blur-[80px] pointer-events-none" />
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-white">{modal === 'add' ? 'Add Service' : 'Edit Service'}</h3>
                            <button onClick={() => setModal(null)}><X size={20} className="text-gray-400 hover:text-white" /></button>
                        </div>
                        {error && <div className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5 mb-5">{error}</div>}
                        <div className="space-y-4 relative z-10">
                            <div>
                                <label className="text-gray-300 text-sm font-medium block mb-1.5">Title</label>
                                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all" placeholder="Service title" />
                            </div>
                            <div>
                                <label className="text-gray-300 text-sm font-medium block mb-1.5">Description</label>
                                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={4}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none" placeholder="Service description" />
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="checkbox" id="isActive" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })}
                                    className="w-4 h-4 accent-primary-500 cursor-pointer" />
                                <label htmlFor="isActive" className="text-gray-300 text-sm cursor-pointer">Show on website</label>
                            </div>
                        </div>
                        <div className="flex gap-3 mt-6 relative z-10">
                            <button onClick={() => setModal(null)} className="flex-1 py-3 bg-dark-700 border border-dark-600 text-gray-300 text-sm rounded-xl hover:bg-dark-600 transition-colors">Cancel</button>
                            <button onClick={save} disabled={saving} className="flex-1 py-3 bg-btn-gradient shadow-glow-primary text-white text-sm font-medium rounded-xl flex items-center justify-center gap-2 disabled:opacity-60 hover:shadow-glow-pink transition-all">
                                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Save size={15} /> Save</>}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
