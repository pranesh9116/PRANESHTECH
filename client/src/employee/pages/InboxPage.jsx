import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Clock, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import api from '../api';

export default function InboxPage() {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/employee/me').then(({ data }) => {
            setAssignments(data.data || []);
        }).catch(console.error).finally(() => setLoading(false));
    }, []);

    // Collect all comments from assignments as inbox items
    const messages = assignments.flatMap(a =>
        (a.comments || [])
            .filter(c => c.from === 'admin')
            .map(c => ({ ...c, projectTitle: a.project?.title, assignmentId: a._id }))
    ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const statusAlerts = assignments.filter(a => a.status === 'changes-requested' || a.status === 'approved');

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-white">Inbox</h2>
                <p className="text-gray-500 text-sm mt-1">{messages.length + statusAlerts.length} notifications</p>
            </div>

            {/* Status Alerts */}
            {statusAlerts.length > 0 && (
                <div>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-3">Status Updates</p>
                    <div className="space-y-2">
                        {statusAlerts.map(a => (
                            <motion.div
                                key={a._id}
                                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                className={`flex items-center gap-3 p-4 rounded-xl border ${a.status === 'approved'
                                    ? 'bg-green-500/8 border-green-500/20'
                                    : 'bg-red-500/8 border-red-500/20'}`}
                            >
                                {a.status === 'approved'
                                    ? <CheckCircle size={18} className="text-green-400 flex-shrink-0" />
                                    : <AlertTriangle size={18} className="text-red-400 flex-shrink-0" />}
                                <div>
                                    <p className="text-sm font-semibold text-white">{a.project?.title}</p>
                                    <p className={`text-xs ${a.status === 'approved' ? 'text-green-400' : 'text-red-400'}`}>
                                        {a.status === 'approved' ? '✓ Work approved by admin' : '⚠ Changes requested by admin'}
                                    </p>
                                </div>
                                <span className="ml-auto text-[10px] text-gray-600">
                                    {new Date(a.updatedAt).toLocaleDateString()}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {/* Admin Messages */}
            <div>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-3">Admin Messages</p>
                {loading ? (
                    <div className="space-y-2">
                        {[...Array(3)].map((_, i) => <div key={i} className="h-16 bg-dark-800 rounded-xl animate-pulse" />)}
                    </div>
                ) : messages.length === 0 ? (
                    <div className="text-center py-14 bg-dark-800/60 border border-dark-700/50 rounded-2xl">
                        <Bell size={40} className="mx-auto mb-3 text-gray-600" />
                        <p className="text-gray-400">No messages yet</p>
                        <p className="text-gray-600 text-sm mt-1">Admin comments will appear here.</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {messages.map((msg, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.04 }}
                                className="flex items-start gap-3 p-4 bg-dark-800 border border-dark-700/50 rounded-xl hover:bg-dark-700/60 transition-colors"
                            >
                                <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                                    <Info size={14} className="text-primary-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-semibold text-primary-400">{msg.senderName || 'Admin'}</span>
                                        <span className="text-[10px] text-gray-600">on</span>
                                        <span className="text-xs text-gray-500 truncate">{msg.projectTitle}</span>
                                    </div>
                                    <p className="text-sm text-gray-300">{msg.text}</p>
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-gray-600 flex-shrink-0 mt-1">
                                    <Clock size={9} />
                                    {new Date(msg.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
