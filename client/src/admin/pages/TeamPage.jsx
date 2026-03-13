import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, CheckCircle, AlertCircle, Users, Eye, EyeOff, Upload, Link as LinkIcon, Image } from 'lucide-react';
import api from '../api';
import { getPhotoUrl } from '../../utils/photoUrl';

const BLANK = { name: '', role: '', image: '', color: '#5b6ef5', github: '#', linkedin: '#', twitter: '#', order: 0, isActive: true };

function MemberModal({ member, onClose, onSaved }) {
    const [form, setForm] = useState(member || BLANK);
    const [saving, setSaving] = useState(false);
    const [err, setErr] = useState('');
    const [photoMode, setPhotoMode] = useState('url'); // 'url' | 'upload'
    const [uploading, setUploading] = useState(false);
    const [uploadErr, setUploadErr] = useState('');
    const [preview, setPreview] = useState(member?.image ? getPhotoUrl(member.image) : '');
    const fileRef = useRef();

    // Sync preview when URL typed
    useEffect(() => {
        if (photoMode === 'url') setPreview(form.image);
    }, [form.image, photoMode]);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        // Local preview immediately
        setPreview(URL.createObjectURL(file));
        setUploadErr('');
        setUploading(true);
        try {
            const fd = new FormData();
            fd.append('photo', file);
            const { data } = await api.post('/site/team/upload-photo', fd, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            if (data.success) {
                setForm(f => ({ ...f, image: data.url }));
                setPreview(getPhotoUrl(data.url)); // resolve for preview
            } else {
                setUploadErr(data.message || 'Upload failed');
            }
        } catch (e) {
            setUploadErr(e.response?.data?.message || 'Upload failed');
        } finally {
            setUploading(false);
        }
    };

    const save = async (e) => {
        e.preventDefault(); setErr(''); setSaving(true);
        try {
            if (form._id) {
                const { data } = await api.put(`/site/team/${form._id}`, form);
                onSaved(data.data, 'update');
            } else {
                const { data } = await api.post('/site/team', form);
                onSaved(data.data, 'create');
            }
            onClose();
        } catch (e) { setErr(e.response?.data?.message || 'Save failed'); }
        finally { setSaving(false); }
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="bg-dark-800 border border-dark-700/50 rounded-2xl shadow-2xl w-full max-w-lg p-6 space-y-4 my-4"
                onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold text-lg">{form._id ? 'Edit' : 'Add'} Team Member</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20} /></button>
                </div>

                {err && <div className="flex gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2"><AlertCircle size={15} />{err}</div>}

                <form onSubmit={save} className="space-y-4">
                    {/* Name + Role */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Name *</label>
                            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Role / Title *</label>
                            <input required value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>

                    {/* ── Photo Section ── */}
                    <div className="bg-dark-900 border border-dark-600 rounded-2xl p-4 space-y-3">
                        <div className="flex items-center justify-between">
                            <label className="text-xs text-gray-400 flex items-center gap-1.5"><Image size={13} />Team Photo</label>
                            {/* Toggle */}
                            <div className="flex bg-dark-800 border border-dark-600 rounded-lg p-0.5 text-xs">
                                <button type="button" onClick={() => setPhotoMode('upload')}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${photoMode === 'upload' ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
                                    <Upload size={11} />Upload
                                </button>
                                <button type="button" onClick={() => setPhotoMode('url')}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${photoMode === 'url' ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
                                    <LinkIcon size={11} />URL
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start">
                            {/* Live preview */}
                            <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border-2 border-dark-700 flex items-center justify-center"
                                style={{ background: preview ? '#111' : form.color + '22' }}>
                                {preview
                                    ? <img src={preview} alt="preview" className="w-full h-full object-cover"
                                        onError={() => setPreview('')} />
                                    : <span className="text-white font-bold text-2xl" style={{ color: form.color }}>
                                        {form.name?.[0]?.toUpperCase() || '?'}
                                    </span>
                                }
                            </div>

                            <div className="flex-1 space-y-2">
                                {photoMode === 'upload' ? (
                                    <>
                                        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                                        <button type="button" onClick={() => fileRef.current?.click()}
                                            disabled={uploading}
                                            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-dark-600 hover:border-primary-500/50 rounded-xl text-sm text-gray-400 hover:text-gray-200 transition-all disabled:opacity-50">
                                            <Upload size={15} />
                                            {uploading ? 'Uploading…' : 'Click to choose photo'}
                                        </button>
                                        {uploadErr && <p className="text-xs text-red-400">{uploadErr}</p>}
                                        {form.image && !uploading && (
                                            <p className="text-xs text-green-400 truncate">✓ {form.image}</p>
                                        )}
                                        <p className="text-xs text-gray-600">JPG, PNG, WebP, GIF · max 5 MB</p>
                                    </>
                                ) : (
                                    <>
                                        <input value={form.image}
                                            onChange={e => { setForm({ ...form, image: e.target.value }); setPreview(e.target.value); }}
                                            placeholder="https://example.com/photo.jpg"
                                            className="w-full bg-dark-800 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                                        <p className="text-xs text-gray-600">Paste any public image URL</p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* ── End Photo Section ── */}

                    {/* Social Links */}
                    <div className="grid grid-cols-3 gap-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">GitHub URL</label>
                            <input value={form.github} onChange={e => setForm({ ...form, github: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">LinkedIn URL</label>
                            <input value={form.linkedin} onChange={e => setForm({ ...form, linkedin: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Twitter URL</label>
                            <input value={form.twitter} onChange={e => setForm({ ...form, twitter: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>

                    {/* Color + Order */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Accent Color</label>
                            <div className="flex gap-2 items-center">
                                <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })}
                                    className="w-10 h-9 rounded-lg border border-dark-600 bg-dark-900 cursor-pointer" />
                                <span className="text-gray-400 text-xs font-mono">{form.color}</span>
                            </div>
                        </div>
                        <div>
                            <label className="text-xs text-gray-400 mb-1 block">Display Order</label>
                            <input type="number" value={form.order} onChange={e => setForm({ ...form, order: +e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-300">
                        <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4" />
                        Show on website
                    </label>

                    <button type="submit" disabled={saving || uploading}
                        className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-btn-gradient text-white font-medium rounded-xl text-sm transition-all disabled:opacity-50">
                        <Save size={15} />{saving ? 'Saving…' : 'Save Member'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}

export default function TeamPage() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null); // null | 'new' | member object
    const [deleting, setDeleting] = useState(null);
    const [toast, setToast] = useState('');

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

    useEffect(() => {
        api.get('/site/team/all')
            .then(({ data }) => setMembers(data.data || []))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const onSaved = (member, type) => {
        setMembers(prev => type === 'create' ? [...prev, member] : prev.map(m => m._id === member._id ? member : m));
        showToast(type === 'create' ? 'Member added!' : 'Member updated!');
    };

    const toggleActive = async (member) => {
        try {
            const { data } = await api.put(`/site/team/${member._id}`, { isActive: !member.isActive });
            setMembers(prev => prev.map(m => m._id === member._id ? data.data : m));
        } catch { }
    };

    const deleteMember = async (id) => {
        setDeleting(id);
        try {
            await api.delete(`/site/team/${id}`);
            setMembers(prev => prev.filter(m => m._id !== id));
            showToast('Member deleted.');
        } catch { }
        finally { setDeleting(null); }
    };

    if (loading) return <div className="animate-pulse space-y-3 pt-4">{[...Array(3)].map((_, i) => <div key={i} className="h-16 bg-dark-800 rounded-2xl" />)}</div>;

    return (
        <div className="space-y-5 pt-2">
            {toast && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-2.5">
                    <CheckCircle size={15} />{toast}
                </motion.div>
            )}

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-400 text-sm"><Users size={16} />{members.length} member{members.length !== 1 ? 's' : ''}</div>
                <button onClick={() => setModal('new')} className="flex items-center gap-2 px-4 py-2 bg-btn-gradient text-white text-sm font-medium rounded-xl shadow-glow-primary hover:shadow-glow-pink transition-all">
                    <Plus size={15} /> Add Member
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                <AnimatePresence>
                    {members.map(member => (
                        <motion.div key={member._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: member.isActive ? 1 : 0.5, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-dark-800 border border-dark-700/50 rounded-2xl p-4 flex flex-col items-center text-center relative overflow-hidden group">
                            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ background: member.color }} />
                            <div className="w-16 h-16 rounded-full overflow-hidden mb-3 border-2 border-dark-700 mt-2 flex-shrink-0">
                                {member.image ? <img src={getPhotoUrl(member.image)} alt={member.name} className="w-full h-full object-cover" />
                                    : <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg" style={{ background: member.color }}>{member.name?.[0]}</div>}
                            </div>
                            <p className="font-semibold text-white text-sm">{member.name}</p>
                            <p className="text-xs mt-0.5 mb-3" style={{ color: member.color + 'bb' }}>{member.role}</p>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => toggleActive(member)} title={member.isActive ? 'Hide from site' : 'Show on site'}
                                    className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-white text-xs">
                                    {member.isActive ? <Eye size={14} /> : <EyeOff size={14} />}
                                </button>
                                <button onClick={() => setModal(member)} className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-primary-400">
                                    <Pencil size={14} />
                                </button>
                                <button onClick={() => deleteMember(member._id)} disabled={deleting === member._id} className="p-1.5 rounded-lg bg-dark-700 text-gray-400 hover:text-red-400">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {members.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500">No team members yet. Click "Add Member" to get started.</div>
                )}
            </div>

            <AnimatePresence>
                {modal && <MemberModal member={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSaved={onSaved} />}
            </AnimatePresence>
        </div>
    );
}
