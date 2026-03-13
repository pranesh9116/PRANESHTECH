import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Save, CheckCircle, AlertCircle, Shield, Calendar, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function AdminProfilePage() {
    const { user } = useAuth();

    const [profile, setProfile] = useState({ name: '', email: '' });
    const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [profileStatus, setProfileStatus] = useState(null); // null | 'loading' | 'success' | 'error'
    const [profileErr, setProfileErr] = useState('');
    const [passStatus, setPassStatus] = useState(null);
    const [passErr, setPassErr] = useState('');

    useEffect(() => {
        if (user) setProfile({ name: user.name || '', email: user.email || '' });
    }, [user]);

    const handleProfileSave = async (e) => {
        e.preventDefault();
        setProfileStatus('loading'); setProfileErr('');
        try {
            await api.put('/admin/auth/update-profile', { name: profile.name, email: profile.email });
            setProfileStatus('success');
            setTimeout(() => setProfileStatus(null), 3000);
        } catch (err) {
            setProfileErr(err.response?.data?.message || 'Failed to update profile');
            setProfileStatus('error');
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setPassStatus('loading'); setPassErr('');
        if (passwords.newPass !== passwords.confirm) {
            setPassErr('New passwords do not match.'); setPassStatus('error'); return;
        }
        if (passwords.newPass.length < 6) {
            setPassErr('Password must be at least 6 characters.'); setPassStatus('error'); return;
        }
        try {
            await api.put('/admin/auth/change-password', {
                currentPassword: passwords.current,
                newPassword: passwords.newPass,
            });
            setPassStatus('success');
            setPasswords({ current: '', newPass: '', confirm: '' });
            setTimeout(() => setPassStatus(null), 3000);
        } catch (err) {
            setPassErr(err.response?.data?.message || 'Failed to change password');
            setPassStatus('error');
        }
    };

    const inputClass = "w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/10 transition-all placeholder-gray-600";

    return (
        <div className="space-y-8 max-w-2xl">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-white">My Profile</h2>
                <p className="text-gray-500 text-sm mt-1">Manage your account details and security settings.</p>
            </div>

            {/* Avatar Card */}
            <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                className="bg-dark-800 border border-dark-700/50 rounded-2xl p-6 flex items-center gap-5"
            >
                <div className="w-16 h-16 rounded-2xl bg-btn-gradient flex items-center justify-center text-2xl font-bold text-white shadow-glow-primary flex-shrink-0">
                    {user?.name?.[0]?.toUpperCase() || 'A'}
                </div>
                <div>
                    <p className="text-white font-semibold text-lg">{user?.name}</p>
                    <p className="text-gray-400 text-sm">{user?.email}</p>
                    <div className="flex items-center gap-4 mt-2">
                        <span className="flex items-center gap-1.5 px-2.5 py-0.5 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs font-medium text-purple-400">
                            <Shield size={11} /> {user?.role || 'admin'}
                        </span>
                        {user?.createdAt && (
                            <span className="flex items-center gap-1.5 text-xs text-gray-500">
                                <Calendar size={11} />
                                Joined {new Date(user.createdAt).toLocaleDateString()}
                            </span>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Update Profile */}
            <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-dark-800 border border-dark-700/50 rounded-2xl p-6 space-y-5"
            >
                <div className="flex items-center gap-2 mb-1">
                    <User size={16} className="text-primary-400" />
                    <h3 className="text-white font-semibold">Personal Information</h3>
                </div>

                {profileStatus === 'success' && (
                    <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-2.5">
                        <CheckCircle size={15} /> Profile updated successfully!
                    </div>
                )}
                {profileStatus === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5">
                        <AlertCircle size={15} /> {profileErr}
                    </div>
                )}

                <form onSubmit={handleProfileSave} className="space-y-4">
                    <div>
                        <label className="text-xs text-gray-400 font-medium mb-1.5 block">Full Name</label>
                        <div className="relative">
                            <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                value={profile.name}
                                onChange={e => setProfile({ ...profile, name: e.target.value })}
                                placeholder="Your name"
                                className={inputClass + ' pl-10'}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs text-gray-400 font-medium mb-1.5 block">Email Address</label>
                        <div className="relative">
                            <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="email"
                                value={profile.email}
                                onChange={e => setProfile({ ...profile, email: e.target.value })}
                                placeholder="your@email.com"
                                className={inputClass + ' pl-10'}
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={profileStatus === 'loading'}
                        className="flex items-center gap-2 px-5 py-2.5 bg-btn-gradient text-white font-medium rounded-xl text-sm shadow-glow-primary hover:shadow-glow-pink transition-all disabled:opacity-50"
                    >
                        <Save size={15} />
                        {profileStatus === 'loading' ? 'Saving…' : 'Save Changes'}
                    </button>
                </form>
            </motion.div>

            {/* Change Password */}
            <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-dark-800 border border-dark-700/50 rounded-2xl p-6 space-y-5"
            >
                <div className="flex items-center gap-2 mb-1">
                    <Lock size={16} className="text-primary-400" />
                    <h3 className="text-white font-semibold">Change Password</h3>
                </div>

                {passStatus === 'success' && (
                    <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-2.5">
                        <CheckCircle size={15} /> Password changed successfully!
                    </div>
                )}
                {passStatus === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5">
                        <AlertCircle size={15} /> {passErr}
                    </div>
                )}

                <form onSubmit={handlePasswordChange} className="space-y-4">
                    {[
                        { label: 'Current Password', key: 'current', show: showCurrent, toggle: () => setShowCurrent(!showCurrent) },
                        { label: 'New Password', key: 'newPass', show: showNew, toggle: () => setShowNew(!showNew) },
                        { label: 'Confirm New Password', key: 'confirm', show: showConfirm, toggle: () => setShowConfirm(!showConfirm) },
                    ].map(({ label, key, show, toggle }) => (
                        <div key={key}>
                            <label className="text-xs text-gray-400 font-medium mb-1.5 block">{label}</label>
                            <div className="relative">
                                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type={show ? 'text' : 'password'}
                                    value={passwords[key]}
                                    onChange={e => setPasswords({ ...passwords, [key]: e.target.value })}
                                    placeholder="••••••••"
                                    className={inputClass + ' pl-10 pr-10'}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={toggle}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                                >
                                    {show ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                        </div>
                    ))}
                    <button
                        type="submit"
                        disabled={passStatus === 'loading'}
                        className="flex items-center gap-2 px-5 py-2.5 bg-btn-gradient text-white font-medium rounded-xl text-sm shadow-glow-primary hover:shadow-glow-pink transition-all disabled:opacity-50"
                    >
                        <Lock size={15} />
                        {passStatus === 'loading' ? 'Changing…' : 'Change Password'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
