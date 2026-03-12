import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Pencil, X, Save, ExternalLink, Github, Search } from 'lucide-react';
import api from '../api';

const EMPTY = {
    title: '',
    category: 'Full Stack',
    desc: '',
    tech: '',
    githubUrl: '',
    liveUrl: '',
    gradient: 'from-primary-500/20 to-accent-purple/20',
    accent: '#5b6ef5'
};

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/projects?limit=100');
            setProjects(data.data || []);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchProjects(); }, []);

    const openAdd = () => { setForm(EMPTY); setModal('add'); setError(''); };
    const openEdit = (p) => {
        setForm({ ...p, tech: (p.tech || []).join(', ') });
        setModal(p);
        setError('');
    };

    const save = async () => {
        setSaving(true); setError('');
        try {
            const payload = {
                ...form,
                tech: form.tech.split(',').map(t => t.trim()).filter(Boolean)
            };
            if (modal === 'add') await api.post('/projects', payload);
            else await api.put(`/projects/${form._id}`, payload);
            setModal(null);
            fetchProjects();
        } catch (e) { setError(e.response?.data?.message || 'Failed to save project'); }
        finally { setSaving(false); }
    };

    const remove = async (id) => {
        if (!window.confirm('Delete this project?')) return;
        await api.delete(`/projects/${id}`);
        fetchProjects();
    };

    const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
    const filtered = projects.filter(p => {
        const matchesSearch = p.title?.toLowerCase().includes(search.toLowerCase()) || p.category?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' ? true : p.category === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Projects</h2>
                    <p className="text-gray-500 text-sm mt-1">{filtered.length} portfolio items</p>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                    <div className="relative w-full sm:w-auto">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..."
                            className="w-full sm:w-56 bg-dark-800 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-all" />
                    </div>
                    <div className="flex gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
                        {categories.map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${filter === c ? 'bg-primary-500 text-white shadow-glow-primary' : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                    <button onClick={openAdd} className="flex flex-shrink-0 items-center gap-2 px-4 py-2 bg-btn-gradient shadow-glow-primary hover:shadow-glow-pink text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all">
                        <Plus size={16} /> New Project
                    </button>
                </div>
            </div>

            <div className="bg-dark-800 border border-dark-700/50 shadow-card rounded-2xl overflow-hidden transition-shadow hover:shadow-card-hover">
                {loading ? (
                    <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-14 bg-dark-600 rounded-xl animate-pulse" />)}</div>
                ) : projects.length === 0 ? (
                    <div className="text-center py-16 text-gray-500">No projects found. Create your first one!</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b border-dark-600 bg-dark-900/50">
                                <tr className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                                    <th className="px-5 py-4 text-left">Title</th>
                                    <th className="px-5 py-4 text-left">Category</th>
                                    <th className="px-5 py-4 text-left">Links</th>
                                    <th className="px-5 py-4 text-left">Tech Stack</th>
                                    <th className="px-5 py-4 text-left">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dark-700">
                                {filtered.map((p) => (
                                    <tr key={p._id} className="hover:bg-dark-700/50 transition-colors group">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-md bg-gradient-to-br flex items-center justify-center text-[10px] font-bold"
                                                    style={{ backgroundColor: `${p.accent}25`, color: p.accent, border: `1px solid ${p.accent}40` }}>
                                                    {p.title?.[0]}
                                                </div>
                                                <span className="text-white font-medium line-clamp-1">{p.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-gray-400">{p.category}</td>
                                        <td className="px-5 py-4">
                                            <div className="flex gap-2">
                                                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white"><Github size={15} /></a>}
                                                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-primary-400"><ExternalLink size={15} /></a>}
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex flex-wrap gap-1 max-w-[200px]">
                                                {p.tech?.slice(0, 3).map(t => (
                                                    <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-dark-600 text-gray-400">{t}</span>
                                                ))}
                                                {p.tech?.length > 3 && <span className="text-[10px] px-1.5 py-0.5 rounded bg-dark-600 text-gray-400">+{p.tech.length - 3}</span>}
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex gap-2">
                                                <button onClick={() => openEdit(p)} className="p-1.5 text-gray-500 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-all"><Pencil size={15} /></button>
                                                <button onClick={() => remove(p._id)} className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"><Trash2 size={15} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center p-4 overflow-y-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="bg-dark-800 border border-dark-600 shadow-card hover:shadow-card-hover transition-shadow rounded-2xl p-8 w-full max-w-2xl my-8 relative overflow-hidden"
                    >
                        {/* Ambient Background Glows */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-900/10 rounded-full blur-[80px] pointer-events-none" />
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-white">{modal === 'add' ? 'New Project' : 'Edit Project'}</h3>
                            <button onClick={() => setModal(null)}><X size={20} className="text-gray-400 hover:text-white" /></button>
                        </div>
                        {error && <div className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5 mb-5">{error}</div>}

                        <div className="space-y-4">
                            <div>
                                <label className="text-gray-300 text-sm font-medium block mb-1.5">Project Title</label>
                                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all" placeholder="E-Commerce Platform" />
                            </div>
                            <div>
                                <label className="text-gray-300 text-sm font-medium block mb-1.5">Category</label>
                                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all">
                                    <option value="Full Stack" className="bg-dark-800">Full Stack</option>
                                    <option value="Web App" className="bg-dark-800">Web App</option>
                                    <option value="Mobile" className="bg-dark-800">Mobile</option>
                                    <option value="Mobile + Web" className="bg-dark-800">Mobile + Web</option>
                                    <option value="EdTech" className="bg-dark-800">EdTech</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-gray-300 text-sm font-medium block mb-1.5">Description</label>
                                <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} rows={3}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none" placeholder="Analytics dashboard with real-time data..." />
                            </div>
                            <div>
                                <label className="text-gray-300 text-sm font-medium block mb-1.5">Tech Stack (comma-separated)</label>
                                <input value={form.tech} onChange={e => setForm({ ...form, tech: e.target.value })}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all" placeholder="React, Node.js, MongoDB" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-gray-300 text-sm font-medium block mb-1.5">GitHub URL (optional)</label>
                                    <input value={form.githubUrl} onChange={e => setForm({ ...form, githubUrl: e.target.value })}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all" placeholder="https://github.com/..." />
                                </div>
                                <div>
                                    <label className="text-gray-300 text-sm font-medium block mb-1.5">Live Demo URL (optional)</label>
                                    <input value={form.liveUrl} onChange={e => setForm({ ...form, liveUrl: e.target.value })}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all" placeholder="https://..." />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-gray-300 text-sm font-medium block mb-1.5">Tailwind Gradient</label>
                                    <input value={form.gradient} onChange={e => setForm({ ...form, gradient: e.target.value })}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all font-mono" placeholder="from-primary-500/20 to-accent-purple/20" />
                                </div>
                                <div>
                                    <label className="text-gray-300 text-sm font-medium block mb-1.5">Accent Color Hex</label>
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full" style={{ backgroundColor: form.accent || '#fff' }} />
                                        <input value={form.accent} onChange={e => setForm({ ...form, accent: e.target.value })}
                                            className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all font-mono" placeholder="#5b6ef5" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 mt-8 relative z-10">
                            <button onClick={() => setModal(null)} className="flex-1 py-3 bg-dark-700 border border-dark-600 text-gray-300 text-sm rounded-xl hover:bg-dark-600 transition-colors">Cancel</button>
                            <button onClick={save} disabled={saving} className="flex-1 py-3 bg-btn-gradient shadow-glow-primary text-white text-sm font-medium rounded-xl flex items-center justify-center gap-2 disabled:opacity-60 hover:shadow-glow-pink transition-all">
                                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Save size={15} /> Save Project</>}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
