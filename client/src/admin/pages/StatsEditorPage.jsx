import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, CheckCircle, AlertCircle, BarChart2 } from 'lucide-react';
import api from '../api';

const DEFAULT_STATS = [
    { title: 'Projects Completed', value: '150+', subtitle: 'Successful Projects' },
    { title: 'Happy Clients', value: '50+', subtitle: 'Worldwide Clients Served' },
    { title: 'Years Experience', value: '5+', subtitle: 'Industry Expertise (MERN)' },
    { title: 'Client Satisfaction', value: '99%', subtitle: 'Robust Solutions Delivered' },
];

export default function StatsEditorPage() {
    const [stats, setStats] = useState(DEFAULT_STATS);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState(null);

    useEffect(() => {
        api.get('/system/settings')
            .then(({ data }) => {
                if (data?.data?.siteStats?.length) setStats(data.data.siteStats);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const updateStat = (index, field, value) => {
        setStats(prev => prev.map((s, i) => i === index ? { ...s, [field]: value } : s));
    };

    const save = async (e) => {
        e.preventDefault(); setStatus(null);
        try {
            const { data } = await api.put('/system/settings', { siteStats: stats });
            if (data.success) setStatus('success');
        } catch { setStatus('error'); }
    };

    if (loading) return <div className="animate-pulse space-y-3 pt-4">{[...Array(4)].map((_, i) => <div key={i} className="h-20 bg-dark-800 rounded-2xl" />)}</div>;

    return (
        <form onSubmit={save} className="space-y-5 pt-2">
            {status === 'success' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-2.5">
                    <CheckCircle size={15} /> Stats updated! Changes are now live on the website.
                </motion.div>
            )}
            {status === 'error' && (
                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5">
                    <AlertCircle size={15} /> Failed to save.
                </div>
            )}

            <p className="text-gray-400 text-sm">Edit the 4 stat cards displayed prominently on the homepage.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-dark-800 border border-dark-700/50 rounded-2xl p-5 space-y-3 relative overflow-hidden">
                        <div className="flex items-center gap-2 mb-1">
                            <BarChart2 size={15} className="text-primary-400" />
                            <span className="text-white text-sm font-semibold">Stat Card {i + 1}</span>
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Title</label>
                            <input value={stat.title} onChange={e => updateStat(i, 'title', e.target.value)}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-xs text-gray-400 mb-1 block">Big Number / Value</label>
                                <input value={stat.value} onChange={e => updateStat(i, 'value', e.target.value)}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm font-bold focus:outline-none focus:border-primary-500/50" />
                            </div>
                            <div>
                                <label className="text-xs text-gray-400 mb-1 block">Subtitle</label>
                                <input value={stat.subtitle} onChange={e => updateStat(i, 'subtitle', e.target.value)}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-btn-gradient shadow-glow-primary hover:shadow-glow-pink text-white text-sm font-semibold rounded-xl transition-all">
                <Save size={16} /> Publish Stats
            </button>
        </form>
    );
}
