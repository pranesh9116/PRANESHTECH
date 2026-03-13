import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, Building2, Save, Loader2, CheckCircle, AlertCircle, Lock, Eye, EyeOff, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function ClientProfilePage() {
    const { user } = useAuth();
    const [profile, setProfile] = useState({ name: '', email: '', phone: '', company: '' });
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);
    const [err, setErr] = useState('');

    const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [pwLoading, setPwLoading] = useState(false);
    const [pwError, setPwError] = useState('');
    const [pwSuccess, setPwSuccess] = useState(false);
    const [showPw, setShowPw] = useState({ current: false, new: false, confirm: false });

    useEffect(() => {
        api.get('/client/settings').then(({ data }) => {
            const c = data.data;
            setProfile({ name: c.name || '', email: c.email || '', phone: c.phone || '', company: c.company || '' });
        }).catch(() => {});
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true); setErr('');
        try {
            await api.put('/client/settings', profile);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (e) {
            setErr(e.response?.data?.message || 'Failed to save profile.');
        } finally { setLoading(false); }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPwError(''); setPwSuccess(false);
        if (passwords.newPassword !== passwords.confirmPassword) { setPwError('New passwords do not match.'); return; }
        if (passwords.newPassword.length < 6) { setPwError('Password must be at least 6 characters.'); return; }
        setPwLoading(true);
        try {
            await api.put('/client/auth/change-password', {
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword,
            });
            setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setPwSuccess(true);
            setTimeout(() => setPwSuccess(false), 3000);
        } catch (err) {
            setPwError(err.response?.data?.message || 'Failed to change password.');
        } finally { setPwLoading(false); }
    };

    const inputClass = "w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600 transition-all";
    const labelClass = "text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider";

    return (
        <div className="space-y-7 max-w-2xl">
            <div>
                <h1 className="text-2xl font-bold text-white">My Profile</h1>
                <p className="text-gray-500 text-sm mt-1">Update your personal information and account details.</p>
            </div>

            {/* Avatar Card */}
            <div className="bg-[#13131f] border border-white/5 rounded-2xl p-6 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0 shadow-lg shadow-indigo-500/20">
                    {profile.name?.[0]?.toUpperCase() || user?.name?.[0]?.toUpperCase() || 'C'}
                </div>
                <div>
                    <p className="text-white font-semibold">{profile.name || 'Your Name'}</p>
                    <p className="text-gray-400 text-sm">{profile.email}</p>
                    <div className="flex items-center gap-3 mt-1.5">
                        {profile.company && (
                            <span className="flex items-center gap-1 text-xs text-gray-500">
                                <Building2 size={11} /> {profile.company}
                            </span>
                        )}
                        {user?.createdAt && (
                            <span className="flex items-center gap-1 text-xs text-gray-500">
                                <Calendar size={11} /> Joined {new Date(user.createdAt).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Edit Form */}
            <div className="bg-[#13131f] border border-white/5 rounded-2xl p-6">
                <h2 className="text-indigo-400 text-base font-bold flex items-center gap-2 mb-5">
                    <User size={16} /> Personal Information
                </h2>

                {err && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5 mb-4">
                        <AlertCircle size={14} /> {err}
                    </div>
                )}
                {saved && (
                    <div className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-400/10 border border-emerald-400/20 rounded-xl px-4 py-2.5 mb-4">
                        <CheckCircle size={14} /> Profile updated successfully!
                    </div>
                )}

                <form onSubmit={handleSave} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>First Name</label>
                            <div className="relative">
                                <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    value={profile.name.split(' ')[0] || ''}
                                    onChange={e => setProfile({ ...profile, name: `${e.target.value} ${profile.name.split(' ').slice(1).join(' ')}`.trim() })}
                                    placeholder="First name"
                                    className={inputClass + ' pl-10'}
                                />
                            </div>
                        </div>
                        <div>
                            <label className={labelClass}>Last Name</label>
                            <div className="relative">
                                <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    value={profile.name.split(' ').slice(1).join(' ') || ''}
                                    onChange={e => setProfile({ ...profile, name: `${profile.name.split(' ')[0]} ${e.target.value}`.trim() })}
                                    placeholder="Last name"
                                    className={inputClass + ' pl-10'}
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Email Address</label>
                        <div className="relative">
                            <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="email"
                                value={profile.email}
                                onChange={e => setProfile({ ...profile, email: e.target.value })}
                                className={inputClass + ' pl-10'}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Phone</label>
                            <div className="relative">
                                <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    value={profile.phone}
                                    onChange={e => setProfile({ ...profile, phone: e.target.value })}
                                    placeholder="+91 9876543210"
                                    className={inputClass + ' pl-10'}
                                />
                            </div>
                        </div>
                        <div>
                            <label className={labelClass}>Company</label>
                            <div className="relative">
                                <Building2 size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    value={profile.company}
                                    onChange={e => setProfile({ ...profile, company: e.target.value })}
                                    placeholder="Your company"
                                    className={inputClass + ' pl-10'}
                                />
                            </div>
                        </div>
                    </div>

                    <button type="submit" disabled={loading}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-semibold rounded-xl transition-all disabled:opacity-60 shadow-lg shadow-indigo-500/20">
                        {loading ? <Loader2 size={15} className="animate-spin" /> : saved ? <CheckCircle size={15} /> : <Save size={15} />}
                        {loading ? 'Saving…' : saved ? 'Saved!' : 'Save Changes'}
                    </button>
                </form>
            </div>

            {/* ── Change Password ── */}
            <div className="bg-[#13131f] border border-white/5 rounded-2xl p-6">
                <h2 className="text-emerald-400 text-base font-bold flex items-center gap-2 mb-5">
                    <Lock size={16} /> Change Password
                </h2>
                <form onSubmit={handleChangePassword} className="space-y-4">
                    {[
                        { key: 'currentPassword', label: 'Current Password', toggle: 'current' },
                        { key: 'newPassword', label: 'New Password', toggle: 'new' },
                        { key: 'confirmPassword', label: 'Confirm New Password', toggle: 'confirm' },
                    ].map(f => (
                        <div key={f.key}>
                            <label className={labelClass}>{f.label}</label>
                            <div className="relative">
                                <input
                                    type={showPw[f.toggle] ? 'text' : 'password'}
                                    value={passwords[f.key]}
                                    onChange={e => setPasswords({ ...passwords, [f.key]: e.target.value })}
                                    placeholder="••••••••"
                                    className={`${inputClass} pr-11 pl-4`}
                                    required
                                />
                                <button type="button"
                                    onClick={() => setShowPw(p => ({ ...p, [f.toggle]: !p[f.toggle] }))}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                                    {showPw[f.toggle] ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                        </div>
                    ))}
                    {pwError && (
                        <p className="flex items-center gap-1.5 text-red-400 text-xs">
                            <AlertCircle size={13} /> {pwError}
                        </p>
                    )}
                    {pwSuccess && (
                        <p className="flex items-center gap-1.5 text-emerald-400 text-xs">
                            <CheckCircle size={13} /> Password changed successfully!
                        </p>
                    )}
                    <button type="submit" disabled={pwLoading}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-xl transition-all disabled:opacity-60 shadow-lg shadow-emerald-500/20">
                        {pwLoading ? <Loader2 size={15} className="animate-spin" /> : <Lock size={15} />}
                        {pwLoading ? 'Changing…' : 'Change Password'}
                    </button>
                </form>
            </div>
        </div>
    );
}
