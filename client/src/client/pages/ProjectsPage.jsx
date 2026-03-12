import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderKanban, Plus, Search, X, ChevronRight, Clock, CheckCircle2 } from 'lucide-react';
import api from '../api';

const statusColors = {
    active: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20',
    testing: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
    completed: 'bg-green-500/15 text-green-400 border-green-500/20',
    paused: 'bg-gray-500/15 text-gray-400 border-gray-500/20',
    planning: 'bg-violet-500/15 text-violet-400 border-violet-500/20',
};

const tabs = ['All Projects', 'Active', 'Testing', 'Completed'];

const gradients = [
    'from-indigo-600/20 to-violet-600/20',
    'from-cyan-600/20 to-blue-600/20',
    'from-emerald-600/20 to-teal-600/20',
    'from-rose-600/20 to-pink-600/20',
];

function ProjectCard({ project, index }) {
    return (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}
            className="bg-[#13131f] border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/25 transition-all cursor-pointer group">
            {/* Cover */}
            <div className={`h-32 bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center relative`}>
                <FolderKanban size={40} className="text-white/20" />
                <div className="absolute top-3 right-3">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase ${statusColors[project.status] || statusColors.planning}`}>
                        {project.status}
                    </span>
                </div>
                <div className="absolute top-3 left-3 text-[10px] font-bold text-white/50 uppercase tracking-widest">
                    {project.category}
                </div>
            </div>
            <div className="p-5">
                <h3 className="text-white font-bold text-lg mb-1 group-hover:text-indigo-300 transition-colors">{project.title}</h3>
                <p className="text-gray-500 text-xs mb-4 line-clamp-2">{project.description || 'No description provided.'}</p>

                <div className="mb-3">
                    <div className="flex items-center justify-between mb-1.5">
                        <p className="text-gray-500 text-xs">Progress</p>
                        <p className="text-white text-xs font-bold">{project.progress}%</p>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                            style={{ width: `${project.progress}%` }} />
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                        {(project.team || []).slice(0, 3).map((m, i) => (
                            <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 border-2 border-[#13131f] flex items-center justify-center text-white text-[10px] font-bold">
                                {m.name?.[0] || 'T'}
                            </div>
                        ))}
                        {project.team?.length > 3 && (
                            <div className="w-7 h-7 rounded-full bg-white/10 border-2 border-[#13131f] flex items-center justify-center text-white text-[10px] font-bold">
                                +{project.team.length - 3}
                            </div>
                        )}
                    </div>
                    {project.deadline && (
                        <div className="text-right">
                            <p className="text-[10px] text-gray-600 uppercase tracking-wider">Deadline</p>
                            <p className="text-gray-400 text-xs font-medium">{new Date(project.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

function NewProjectModal({ onClose, onCreated }) {
    const [form, setForm] = useState({ title: '', category: '', description: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await api.post('/client/projects', form);
            onCreated(data.data);
            onClose();
        } catch (err) { alert('Failed to submit project request.'); }
        finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-[#13131f] border border-white/8 rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                    <h3 className="text-white font-bold text-lg">Request New Project</h3>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-lg transition-colors"><X size={18} /></button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Project Title</label>
                        <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                            placeholder="e.g. E-commerce Website Redesign"
                            className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600" />
                    </div>
                    <div>
                        <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Category</label>
                        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                            className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50">
                            <option value="">Select category</option>
                            {['Web Application', 'Mobile App', 'UI/UX Design', 'Backend APIs', 'Cloud Infrastructure', 'Other'].map(c => <option key={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Brief Description</label>
                        <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                            rows={3} placeholder="Describe your project requirements..."
                            className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600 resize-none" />
                    </div>
                    <button type="submit" disabled={loading}
                        className="w-full py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-semibold rounded-xl transition-all disabled:opacity-60 shadow-lg shadow-indigo-500/20">
                        {loading ? 'Submitting...' : 'Submit Project Request'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('All Projects');
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        api.get('/client/projects')
            .then(({ data }) => setProjects(data.data || []))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const filtered = projects.filter(p => {
        const matchTab = activeTab === 'All Projects' || p.status === activeTab.toLowerCase();
        const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase());
        return matchTab && matchSearch;
    });

    const counts = {
        'All Projects': projects.length,
        'Active': projects.filter(p => p.status === 'active').length,
        'Testing': projects.filter(p => p.status === 'testing').length,
        'Completed': projects.filter(p => p.status === 'completed').length,
    };

    return (
        <div className="space-y-7">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">My Projects</h1>
                    <p className="text-gray-500 text-sm mt-1">Overview of all ongoing software development cycles and completed digital transformations.</p>
                </div>
                <button onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/20 text-sm flex-shrink-0">
                    <Plus size={16} /> Create New Project
                </button>
            </div>

            {/* Tabs & Search */}
            <div className="flex items-center justify-between gap-4">
                <div className="flex gap-1">
                    {tabs.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeTab === tab
                                ? 'text-indigo-300 border-b-2 border-indigo-500'
                                : 'text-gray-500 hover:text-gray-300'}`}>
                            {tab} <span className="text-gray-600 text-xs">({counts[tab] ?? 0})</span>
                        </button>
                    ))}
                </div>
                <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                    <input value={search} onChange={e => setSearch(e.target.value)}
                        placeholder="Search projects..."
                        className="bg-[#13131f] border border-white/8 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 w-48" />
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {[...Array(4)].map((_, i) => <div key={i} className="h-72 bg-white/3 rounded-2xl animate-pulse" />)}
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-20 bg-[#13131f] border border-white/5 rounded-2xl">
                    <FolderKanban size={48} className="mx-auto mb-4 text-gray-700" />
                    <p className="text-gray-400 font-semibold">No projects found</p>
                    <p className="text-gray-600 text-sm mt-1">Request a new project to get started.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filtered.map((p, i) => <ProjectCard key={p._id} project={p} index={i} />)}
                    {/* Start New Initiative card */}
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        onClick={() => setShowModal(true)}
                        className="bg-[#13131f] border-2 border-dashed border-white/10 hover:border-indigo-500/30 rounded-2xl flex flex-col items-center justify-center py-16 cursor-pointer transition-all group">
                        <div className="w-14 h-14 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-all">
                            <Plus size={24} className="text-indigo-400" />
                        </div>
                        <p className="text-gray-300 font-semibold mb-1">Start New Initiative</p>
                        <p className="text-gray-600 text-sm text-center px-6">Define requirements and kickstart your next project</p>
                    </motion.div>
                </div>
            )}

            {showModal && <NewProjectModal onClose={() => setShowModal(false)} onCreated={p => setProjects(prev => [p, ...prev])} />}
        </div>
    );
}
