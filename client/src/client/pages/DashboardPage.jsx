import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FolderKanban, Clock, CheckSquare, TrendingUp, ArrowRight, FileText, MessageSquare, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const statusColors = {
    active: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20',
    testing: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
    completed: 'bg-green-500/15 text-green-400 border-green-500/20',
    paused: 'bg-gray-500/15 text-gray-400 border-gray-500/20',
    planning: 'bg-violet-500/15 text-violet-400 border-violet-500/20',
};

function StatCard({ icon: Icon, label, value, sub, badge, color }) {
    return (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="bg-[#13131f] border border-white/5 rounded-2xl p-5 relative overflow-hidden">
            <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon size={20} />
                </div>
                {badge && <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">{badge}</span>}
            </div>
            <p className="text-gray-500 text-sm mb-1">{label}</p>
            <p className="text-2xl font-bold text-white">{value} {sub && <span className="text-gray-500 text-sm font-normal">{sub}</span>}</p>
        </motion.div>
    );
}

const services = [
    { label: 'UI/UX Design', icon: '🎨' },
    { label: 'Frontend Dev', icon: '💻' },
    { label: 'QA Testing', icon: '🔍' },
    { label: 'Backend APIs', icon: '⚙️' },
];

export default function ClientDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/client/dashboard')
            .then(({ data: res }) => setData(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const now = new Date();
    const hour = now.getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    if (loading) return (
        <div className="space-y-6 animate-pulse">
            <div className="h-10 bg-white/5 rounded-xl w-64" />
            <div className="grid grid-cols-3 gap-4">{[...Array(3)].map((_, i) => <div key={i} className="h-32 bg-white/5 rounded-2xl" />)}</div>
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">
                        {greeting}, {user?.name?.split(' ')[0]}! 👋
                    </h1>
                    <p className="text-gray-500 mt-1 text-sm">Welcome back to your project dashboard.</p>
                </div>
                <div className="relative hidden md:block">
                    <input placeholder="Search projects..."
                        className="bg-[#13131f] border border-white/8 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 w-56" />
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard icon={FolderKanban} label="Total Projects" value={data?.totalProjects ?? 0}
                    badge="+12%" color="bg-indigo-500/15 text-indigo-400" />
                <StatCard icon={Clock} label="Hours Logged" value={data?.hoursLogged ?? 0}
                    sub="this month" color="bg-violet-500/15 text-violet-400" />
                <StatCard icon={CheckSquare} label="Active Tasks" value={data?.activeTasks ?? 0}
                    badge={data?.activeTasks > 0 ? `${data.activeTasks} Active` : undefined}
                    color="bg-emerald-500/15 text-emerald-400" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Project Progress */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-white font-bold text-lg">Project Progress</h2>
                        <button onClick={() => navigate('/client/projects')}
                            className="text-indigo-400 hover:text-indigo-300 text-sm font-medium flex items-center gap-1 transition-colors">
                            View All <ArrowRight size={13} />
                        </button>
                    </div>
                    {!data?.recentProjects?.length ? (
                        <div className="text-center py-14 bg-[#13131f] border border-white/5 rounded-2xl">
                            <FolderKanban size={40} className="mx-auto mb-3 text-gray-600" />
                            <p className="text-gray-400 font-semibold">No active projects yet</p>
                            <p className="text-gray-600 text-sm mt-1">Contact us to start your first project.</p>
                        </div>
                    ) : (
                        data.recentProjects.map((pr, i) => (
                            <motion.div key={pr._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                                className="bg-[#13131f] border border-white/5 rounded-2xl p-5 hover:border-indigo-500/20 transition-all cursor-pointer"
                                onClick={() => navigate('/client/projects')}>
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                                            <FolderKanban size={18} />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold text-sm">{pr.title}</h3>
                                            <p className="text-gray-600 text-xs">{pr.category} • {pr.phase}</p>
                                        </div>
                                    </div>
                                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase ${statusColors[pr.status] || statusColors.planning}`}>
                                        {pr.status}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <p className="text-gray-500 text-xs">Phase: {pr.phase}</p>
                                    <p className="text-white text-xs font-bold">{pr.progress}%</p>
                                </div>
                                <div className="w-full bg-white/5 rounded-full h-1.5">
                                    <div className="h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
                                        style={{ width: `${pr.progress}%` }} />
                                </div>
                                {pr.deadline && (
                                    <p className="text-gray-600 text-[10px] mt-2 text-right">
                                        Due: <span className="text-gray-400 font-medium">{new Date(pr.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                    </p>
                                )}
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Right panel */}
                <div className="space-y-5">
                    {/* Request Service */}
                    <div>
                        <h2 className="text-white font-bold text-lg mb-4">Request Service</h2>
                        <div className="space-y-2">
                            {services.map(svc => (
                                <button key={svc.label}
                                    onClick={() => navigate('/client/messages')}
                                    className="w-full flex items-center justify-between px-4 py-3 bg-[#13131f] border border-white/5 hover:border-indigo-500/20 rounded-xl text-sm text-gray-300 hover:text-white transition-all group">
                                    <span className="flex items-center gap-3">
                                        <span>{svc.icon}</span> {svc.label}
                                    </span>
                                    <ArrowRight size={14} className="text-gray-600 group-hover:text-indigo-400 transition-colors" />
                                </button>
                            ))}
                        </div>
                        <button onClick={() => navigate('/client/messages')}
                            className="w-full py-3 mt-4 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-semibold rounded-xl transition-all text-sm shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2">
                            <Zap size={15} /> Start New Project →
                        </button>
                    </div>

                    {/* Recent Activity */}
                    <div>
                        <h2 className="text-white font-bold text-lg mb-4">Recent Activity</h2>
                        <div className="space-y-3">
                            {data?.recentActivity?.length ? data.recentActivity.map((act, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${act.type === 'invoice' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-indigo-500/15 text-indigo-400'}`}>
                                        {act.type === 'invoice' ? <FileText size={14} /> : <MessageSquare size={14} />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-gray-200 text-xs font-semibold truncate">{act.title}</p>
                                        <p className="text-gray-600 text-[10px] truncate">{act.subtitle}</p>
                                    </div>
                                    <p className="text-gray-600 text-[10px] flex-shrink-0">
                                        {(() => {
                                            const diff = Date.now() - new Date(act.time).getTime();
                                            if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
                                            if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
                                            return 'Yesterday';
                                        })()}
                                    </p>
                                </div>
                            )) : (
                                <p className="text-gray-600 text-sm text-center py-4">No recent activity</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
