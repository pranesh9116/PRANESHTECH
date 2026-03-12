import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FolderKanban, Clock, CheckCircle2, AlertCircle, Loader2,
    BookOpen, X, Upload, Download, ArrowRight, ChevronRight,
    MessageSquare, Send, Paperclip, Zap, Bell
} from 'lucide-react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import ProjectModal from '../components/ProjectModal';

const PHASES = ['Wireframing', 'Development', 'Testing', 'Deployment'];

const statusStyles = {
    'in-review': { cls: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20', label: 'In Review' },
    'changes-requested': { cls: 'bg-red-500/15 text-red-400 border-red-500/20', label: 'Changes Requested' },
    'approved': { cls: 'bg-green-500/15 text-green-400 border-green-500/20', label: 'Approved' },
    'in-progress': { cls: 'bg-blue-500/15 text-blue-400 border-blue-500/20', label: 'In Progress' },
};

function PhaseBar({ phase }) {
    const idx = PHASES.indexOf(phase);
    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-400 font-medium">Current Phase</p>
                <span className="text-xs font-semibold text-primary-400">{phase}</span>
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



function ProjectCard({ assignment, onOpenWorkspace }) {
    const [commentText, setCommentText] = useState('');
    const [sending, setSending] = useState(false);
    const statusStyle = statusStyles[assignment.status] || statusStyles['in-progress'];

    const sendComment = async () => {
        if (!commentText.trim()) return;
        setSending(true);
        try {
            await api.post(`/employee/assignments/${assignment._id}/comment`, { text: commentText });
            setCommentText('');
        } catch (e) { console.error(e); }
        finally { setSending(false); }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-dark-800/80 backdrop-blur-sm border border-dark-700/60 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all flex flex-col group"
        >
            {/* Top accent line */}
            <div className="h-0.5 bg-btn-gradient" />

            <div className="p-6 flex-1 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Assigned by {assignment.assignedBy?.name || 'Admin'}</p>
                            <span className="text-gray-600">·</span>
                            <p className="text-[10px] text-gray-600">{new Date(assignment.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                        </div>
                        <h3 className="text-white font-bold text-xl tracking-tight">{assignment.project?.title}</h3>
                        <p className="text-gray-500 text-xs mt-0.5">{assignment.project?.category}</p>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border flex-shrink-0 ${statusStyle.cls}`}>
                        {statusStyle.label}
                    </span>
                </div>

                {/* Phase bar */}
                <div className="mb-5">
                    <PhaseBar phase={assignment.phase || 'Wireframing'} />
                </div>

                {/* Workspace Button */}
                <button
                    onClick={() => onOpenWorkspace(assignment)}
                    className="flex items-center justify-center gap-2 py-3.5 bg-btn-gradient shadow-glow-primary hover:shadow-glow-pink text-white text-sm font-semibold rounded-xl transition-all w-full mb-5"
                >
                    <BookOpen size={16} /> Open Project Workspace
                </button>

                {/* Quick Comms */}
                <div className="border-t border-dark-700 pt-4">
                    <p className="text-xs text-gray-500 font-medium mb-2 flex items-center gap-1.5">
                        <MessageSquare size={11} /> Request Clarification
                    </p>
                    <div className="flex gap-2">
                        <input
                            value={commentText}
                            onChange={e => setCommentText(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && sendComment()}
                            placeholder="Type a message to admin..."
                            className="flex-1 bg-dark-900 border border-dark-600 rounded-xl py-2.5 px-3 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 placeholder-gray-600 transition-all"
                        />
                        <button
                            onClick={sendComment}
                            disabled={sending || !commentText.trim()}
                            className="w-10 h-10 rounded-xl bg-btn-gradient shadow-glow-primary flex items-center justify-center text-white disabled:opacity-40 transition-all flex-shrink-0"
                        >
                            {sending ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function EmployeeDashboard() {
    const { user } = useAuth();
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [workspaceFor, setWorkspaceFor] = useState(null);

    const handleUpdateAssignment = (updated) => {
        setAssignments(prev => prev.map(a => a._id === updated._id ? updated : a));
        setWorkspaceFor(updated);
    };

    useEffect(() => {
        api.get('/employee/me').then(({ data }) => {
            setAssignments(data.data || []);
        }).catch(console.error).finally(() => setLoading(false));
    }, []);

    const now = new Date();
    const timeOfDay = now.getHours() < 12 ? 'morning' : now.getHours() < 17 ? 'afternoon' : 'evening';

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm">Good {timeOfDay} 👋</p>
                    <h2 className="text-2xl font-bold text-white mt-0.5">
                        {user?.name?.split(' ')[0] || 'Employee'}'s Dashboard
                    </h2>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className="text-xs text-gray-500">Active Projects</p>
                        <p className="text-2xl font-bold text-primary-400">{assignments.length}</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-btn-gradient flex items-center justify-center shadow-glow-primary text-white font-bold text-lg">
                        {user?.name?.[0]?.toUpperCase() || 'E'}
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'In Progress', count: assignments.filter(a => a.status === 'in-progress').length, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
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

            {/* Active Projects */}
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse shadow-glow-primary" />
                    <h3 className="text-white font-semibold text-lg">Active Assignments</h3>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[...Array(2)].map((_, i) => (
                            <div key={i} className="h-72 bg-dark-800 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                ) : assignments.length === 0 ? (
                    <div className="text-center py-16 bg-dark-800/60 border border-dark-700/50 rounded-2xl">
                        <FolderKanban size={48} className="mx-auto mb-4 text-gray-600" />
                        <p className="text-gray-400 font-semibold">No projects assigned yet</p>
                        <p className="text-gray-600 text-sm mt-1">Ask your admin to assign you a project.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        {assignments.map(a => (
                            <ProjectCard key={a._id} assignment={a} onOpenWorkspace={setWorkspaceFor} />
                        ))}
                    </div>
                )}
            </div>

            {/* Workspace Modal */}
            {workspaceFor && (
                <ProjectModal
                    assignment={workspaceFor}
                    onClose={() => setWorkspaceFor(null)}
                    onAssignmentUpdated={handleUpdateAssignment}
                />
            )}
        </div>
    );
}
