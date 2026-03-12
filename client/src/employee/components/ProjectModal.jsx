import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderKanban, CheckCircle2, BookOpen, Upload, X, File, FileText, DownloadCloud, Loader2 } from 'lucide-react';
import api from '../api';

const statusStyles = {
    'in-review': 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
    'changes-requested': 'bg-red-500/15 text-red-400 border-red-500/20',
    'approved': 'bg-green-500/15 text-green-400 border-green-500/20',
    'in-progress': 'bg-blue-500/15 text-blue-400 border-blue-500/20',
};

export default function ProjectModal({ assignment, onClose, onAssignmentUpdated }) {
    const [activeTab, setActiveTab] = useState('details'); // details, upload, download
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileUpload = async (e) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);
        const formData = new FormData();
        Array.from(files).forEach(f => formData.append('files', f));

        try {
            const { data } = await api.post(`/employee/assignments/${assignment._id}/files`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (data.success) {
                if (onAssignmentUpdated) onAssignmentUpdated(data.data);
                e.target.value = ''; // Reset
                setActiveTab('download'); // Switch to download tab to see uploaded file
            }
        } catch (error) {
            console.error('Upload failed:', error);
            alert('File upload failed.');
        } finally {
            setUploading(false);
        }
    };

    const allFiles = [
        ...(assignment.adminFiles || []).map(f => ({ ...f, type: 'Admin' })),
        ...(assignment.employeeFiles || []).map(f => ({ ...f, type: 'Employee' }))
    ];

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-dark-800 border border-dark-600 rounded-2xl shadow-2xl overflow-hidden relative z-[60]"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-dark-700 bg-dark-900/50">
                        <div>
                            <p className="text-xs text-primary-400 font-semibold uppercase tracking-widest mb-1">Project Workspace</p>
                            <h3 className="text-xl font-bold text-white leading-none">{assignment.project?.title}</h3>
                        </div>
                        <button onClick={onClose} className="p-2 bg-dark-700 text-gray-400 hover:text-white rounded-lg transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-dark-700 px-6 pt-4 gap-6 bg-dark-900/30">
                        {[
                            { id: 'details', label: 'Project Details', icon: BookOpen },
                            { id: 'upload', label: 'Upload Assets', icon: Upload },
                            { id: 'download', label: 'Project Files', icon: FolderKanban },
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 pb-4 border-b-2 font-medium text-sm transition-all ${activeTab === tab.id
                                        ? 'border-primary-500 text-primary-400'
                                        : 'border-transparent text-gray-400 hover:text-gray-300'
                                    }`}
                            >
                                <tab.icon size={16} /> {tab.label}
                                {tab.id === 'download' && allFiles.length > 0 && (
                                    <span className="ml-1 px-1.5 py-0.5 rounded-md bg-dark-700 text-[10px]">{allFiles.length}</span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 bg-dark-800">

                        {/* Tab 1: Project Details */}
                        {activeTab === 'details' && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="bg-dark-900/40 border border-dark-700 rounded-xl p-4">
                                        <p className="text-gray-500 text-xs font-semibold mb-1">Status</p>
                                        <span className={`inline-block text-xs font-bold px-2 py-1 rounded border ${statusStyles[assignment.status]}`}>
                                            {assignment.status.replace('-', ' ').toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="bg-dark-900/40 border border-dark-700 rounded-xl p-4">
                                        <p className="text-gray-500 text-xs font-semibold mb-1">Phase</p>
                                        <p className="text-gray-200 text-sm font-medium">{assignment.phase}</p>
                                    </div>
                                    <div className="bg-dark-900/40 border border-dark-700 rounded-xl p-4">
                                        <p className="text-gray-500 text-xs font-semibold mb-1">Assigned By</p>
                                        <p className="text-gray-200 text-sm font-medium">{assignment.assignedBy?.name || 'Admin'}</p>
                                    </div>
                                    <div className="bg-dark-900/40 border border-dark-700 rounded-xl p-4">
                                        <p className="text-gray-500 text-xs font-semibold mb-1">Deadline</p>
                                        <p className="text-gray-200 text-sm font-medium">
                                            {assignment.deadline ? new Date(assignment.deadline).toLocaleDateString() : 'No Deadline'}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-gray-300 font-semibold mb-3 flex items-center gap-2">
                                        <BookOpen size={16} className="text-primary-400" /> Executive Instructions
                                    </h4>
                                    <div className="bg-dark-900/60 border border-dark-700 rounded-xl p-5 text-gray-300 text-sm leading-relaxed font-mono whitespace-pre-wrap">
                                        {assignment.instructions || 'No special instructions provided.'}
                                    </div>
                                </div>

                                {assignment.tasks?.length > 0 && (
                                    <div>
                                        <h4 className="text-gray-300 font-semibold mb-3 flex items-center gap-2">
                                            <CheckCircle2 size={16} className="text-green-400" /> Milestone Checklist
                                        </h4>
                                        <div className="space-y-2">
                                            {assignment.tasks.map((task, i) => (
                                                <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${task.completed ? 'bg-green-500/5 border-green-500/15' : 'bg-dark-900/40 border-dark-700'}`}>
                                                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${task.completed ? 'border-green-400 bg-green-500/20' : 'border-gray-600'}`}>
                                                        {task.completed && <CheckCircle2 size={10} className="text-green-400" />}
                                                    </div>
                                                    <span className={`text-sm ${task.completed ? 'text-gray-500 line-through' : 'text-gray-300'}`}>{task.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Tab 2: Upload Assets */}
                        {activeTab === 'upload' && (
                            <div className="py-8">
                                <div className="max-w-xl mx-auto text-center">
                                    <div className="w-20 h-20 bg-primary-500/10 border border-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow-primary">
                                        <Upload size={32} className="text-primary-400" />
                                    </div>
                                    <h3 className="text-white font-semibold text-lg mb-2">Upload Project Assets</h3>
                                    <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                                        Submit your completed work, source files, or deliverables directly to the admin for review. All file types are supported.
                                    </p>

                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        className="hidden"
                                        multiple
                                        onChange={handleFileUpload}
                                    />
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={uploading}
                                        className="flex items-center justify-center gap-3 px-8 py-4 bg-btn-gradient hover:shadow-glow-pink text-white font-bold rounded-xl transition-all w-full md:w-auto mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {uploading ? (
                                            <><Loader2 size={18} className="animate-spin" /> Uploading...</>
                                        ) : (
                                            <><FileText size={18} /> Select Files from Computer</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Tab 3: Download Assets */}
                        {activeTab === 'download' && (
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <h4 className="text-white font-semibold text-lg">Project Files ({allFiles.length})</h4>
                                    {allFiles.length > 0 && (
                                        <button
                                            onClick={() => setActiveTab('upload')}
                                            className="text-primary-400 hover:text-primary-300 text-sm font-medium flex items-center gap-1"
                                        >
                                            <Upload size={14} /> Upload More
                                        </button>
                                    )}
                                </div>

                                {allFiles.length === 0 ? (
                                    <div className="text-center py-16 bg-dark-900/30 border border-dark-700/50 rounded-2xl">
                                        <File size={40} className="mx-auto mb-4 text-gray-600" />
                                        <p className="text-gray-400 font-semibold mb-1">No files available yet</p>
                                        <p className="text-gray-600 text-sm">Admins or you haven't uploaded any files to this project.</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {allFiles.map((f, i) => (
                                            <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-dark-700 bg-dark-900/40 hover:bg-dark-900/60 hover:border-dark-600 transition-all group">
                                                <div className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center flex-shrink-0 text-gray-400 group-hover:text-primary-400 group-hover:bg-primary-500/10 transition-colors">
                                                    <File size={20} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-200 truncate" title={f.name}>{f.name}</p>
                                                    <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
                                                        <span>{f.size || 'Unknown Size'}</span>
                                                        <span>·</span>
                                                        <span className={f.type === 'Admin' ? 'text-accent-purple' : 'text-blue-400'}>{f.type}</span>
                                                        <span>·</span>
                                                        <span>{new Date(f.uploadedAt).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                                <a
                                                    href={`http://localhost:5000${f.url}`}
                                                    target="_blank" rel="noopener noreferrer"
                                                    download={f.name}
                                                    className="w-8 h-8 rounded-lg bg-dark-700 flex items-center justify-center text-gray-400 hover:text-white hover:bg-dark-600 transition-all flex-shrink-0 flex-col"
                                                >
                                                    <DownloadCloud size={16} />
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
