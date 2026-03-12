import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquare, Briefcase, Code, Users, TrendingUp, Clock, CheckCircle, AlertCircle, Eye, FolderKanban, Network, LayoutDashboard, FileText } from 'lucide-react';
import api from '../api';

function StatCard({ label, value, icon: Icon, color, loading }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-dark-800 border border-dark-700/50 shadow-card hover:shadow-card-hover rounded-2xl p-6 flex items-center gap-5 transition-shadow"
        >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-glow-primary/40`}>
                <Icon size={22} className="text-white" />
            </div>
            <div>
                <p className="text-gray-400 text-sm mb-1">{label}</p>
                {loading ? (
                    <div className="h-7 w-12 bg-dark-600 rounded animate-pulse" />
                ) : (
                    <p className="text-2xl font-bold text-white">{value}</p>
                )}
            </div>
        </motion.div>
    );
}

export default function DashboardPage() {
    const [stats, setStats] = useState(null);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/system/dashboard-analytics')
            .then(({ data }) => {
                if(data.success) {
                    setStats(data.data);
                    setContacts(data.data.recentContacts || []);
                }
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const statCards = [
        { label: 'Unique Visitors', value: stats?.visitors, icon: Eye, color: 'from-blue-500 to-indigo-600' },
        { label: 'Client Projects', value: stats?.clientProjects, icon: FolderKanban, color: 'from-primary-500 to-accent-purple' },
        { label: 'Website Projects', value: stats?.websiteProjects, icon: Code, color: 'from-accent-pink to-accent-purple' },
        { label: 'Total Clients', value: stats?.clients, icon: Network, color: 'from-green-500 to-emerald-600' },
        { label: 'Total Employees', value: stats?.employees, icon: Users, color: 'from-orange-500 to-red-600' },
        { label: 'Active Tasks', value: stats?.assignments, icon: LayoutDashboard, color: 'from-teal-500 to-cyan-600' },
        { label: 'Active Services', value: stats?.services, icon: Briefcase, color: 'from-accent-cyan to-primary-500' },
        { label: 'Total Invoices', value: stats?.invoices, icon: FileText, color: 'from-yellow-500 to-amber-600' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-white mb-1">Dashboard Overview</h2>
                <p className="text-gray-500 text-sm">Welcome back! Analyze all application functions here.</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {statCards.map((s, i) => (
                    <motion.div key={s.label} transition={{ delay: i * 0.05 }}>
                        <StatCard {...s} loading={loading} />
                    </motion.div>
                ))}
            </div>

            {/* Recent Contacts */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-dark-800 border border-dark-700/50 shadow-card rounded-2xl p-7"
            >
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-white text-lg flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary-500 shadow-glow-primary animate-pulse" />
                        Recent Contact Submissions
                    </h3>
                    <Link to="/admin/contacts" className="text-primary-400 text-sm hover:text-primary-300 font-medium transition-colors">View all →</Link>
                </div>

                {loading ? (
                    <div className="space-y-3">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-14 bg-white/5 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : contacts.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                        <MessageSquare size={40} className="mx-auto mb-3 opacity-30" />
                        <p>No contact submissions yet.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-gray-400 text-xs font-semibold uppercase tracking-wider border-b border-dark-600 bg-dark-900/50">
                                    <th className="text-left py-4 px-4 rounded-tl-lg">Name</th>
                                    <th className="text-left py-4 px-4">Email</th>
                                    <th className="text-left py-4 px-4">Subject</th>
                                    <th className="text-left py-4 px-4">Status</th>
                                    <th className="text-left py-4 px-4 rounded-tr-lg">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dark-700">
                                {contacts.map((c) => (
                                    <tr key={c._id} className="hover:bg-dark-700/50 transition-colors group">
                                        <td className="py-4 px-4 text-white font-medium">{c.name}</td>
                                        <td className="py-4 px-4 text-gray-400 group-hover:text-gray-300 transition-colors">{c.email}</td>
                                        <td className="py-4 px-4 text-gray-400 max-w-[180px] truncate">{c.subject}</td>
                                        <td className="py-4 px-4">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${c.status === 'resolved'
                                                ? 'bg-green-500/15 text-green-400'
                                                : c.status === 'pending'
                                                    ? 'bg-yellow-500/15 text-yellow-400'
                                                    : 'bg-blue-500/15 text-blue-400'
                                                }`}>
                                                {c.status || 'new'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-gray-500 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
