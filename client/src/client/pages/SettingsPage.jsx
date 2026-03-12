import React, { useEffect, useState } from 'react';
import { User, Shield, Bell, Lock, Save, Loader2, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function SettingsPage() {
    const { user, logout } = useAuth();
    const [profile, setProfile] = useState({ name: '', email: '', phone: '', company: '' });
    const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [loading, setLoading] = useState(false);
    const [pwLoading, setPwLoading] = useState(false);
    const [saved, setSaved] = useState(false);
    const [pwError, setPwError] = useState('');
    const [pwSuccess, setPwSuccess] = useState(false);
    const [notifications, setNotifications] = useState({ email: true, push: false });

    useEffect(() => {
        api.get('/client/settings').then(({ data }) => {
            const c = data.data;
            setProfile({ name: c.name || '', email: c.email || '', phone: c.phone || '', company: c.company || '' });
            if (c.notifications) setNotifications(c.notifications);
        }).catch(console.error);
    }, []);

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put('/client/settings', { ...profile, notifications });
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPwError('');
        setPwSuccess(false);
        if (passwords.newPassword !== passwords.confirmPassword) {
            setPwError('New passwords do not match.');
            return;
        }
        setPwLoading(true);
        try {
            await api.put('/client/auth/change-password', {
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword,
            });
            setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setPwSuccess(true);
            setTimeout(() => setPwSuccess(false), 2500);
        } catch (err) {
            setPwError(err.response?.data?.message || 'Failed to change password.');
        } finally { setPwLoading(false); }
    };

    const Section = ({ icon: Icon, title, children, color = 'text-indigo-400' }) => (
        <div>
            <h2 className={`text-lg font-bold flex items-center gap-2 mb-4 ${color}`}>
                <Icon size={18} /> {title}
            </h2>
            <div className="bg-[#13131f] border border-white/5 rounded-2xl p-6">{children}</div>
        </div>
    );

    return (
        <div className="space-y-8 max-w-2xl">
            <div>
                <h1 className="text-3xl font-bold text-white">Settings</h1>
                <p className="text-gray-500 text-sm mt-1">Manage your account preferences and security settings.</p>
            </div>

            {/* Profile */}
            <Section icon={User} title="Profile">
                <form onSubmit={handleSaveProfile} className="space-y-5">
                    {/* Avatar */}
                    <div className="flex items-center gap-5 mb-6">
                        <div className="relative">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-3xl font-bold">
                                {profile.name?.[0]?.toUpperCase() || 'C'}
                            </div>
                        </div>
                        <div>
                            <p className="text-white font-semibold">{profile.name || 'Your Name'}</p>
                            <p className="text-gray-500 text-sm">{profile.email}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">First Name</label>
                            <input value={profile.name.split(' ')[0] || ''} onChange={e => setProfile({ ...profile, name: `${e.target.value} ${profile.name.split(' ').slice(1).join(' ')}`.trim() })}
                                placeholder="First name"
                                className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600" />
                        </div>
                        <div>
                            <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Last Name</label>
                            <input value={profile.name.split(' ').slice(1).join(' ') || ''} onChange={e => setProfile({ ...profile, name: `${profile.name.split(' ')[0]} ${e.target.value}`.trim() })}
                                placeholder="Last name"
                                className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600" />
                        </div>
                    </div>
                    <div>
                        <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Email Address</label>
                        <input type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })}
                            className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Phone</label>
                            <input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })}
                                placeholder="+91 9876543210"
                                className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600" />
                        </div>
                        <div>
                            <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Company</label>
                            <input value={profile.company} onChange={e => setProfile({ ...profile, company: e.target.value })}
                                placeholder="Your company"
                                className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600" />
                        </div>
                    </div>
                    <button type="submit" disabled={loading}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-semibold rounded-xl transition-all disabled:opacity-60 shadow-lg shadow-indigo-500/20">
                        {loading ? <Loader2 size={16} className="animate-spin" /> : saved ? <CheckCircle size={16} className="text-emerald-300" /> : <Save size={16} />}
                        {saved ? 'Saved!' : 'Save Changes'}
                    </button>
                </form>
            </Section>

            {/* Security */}
            <Section icon={Shield} title="Security" color="text-emerald-400">
                <div className="space-y-4">
                    <form onSubmit={handleChangePassword} className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-[#0d0d18] rounded-xl border border-white/5">
                            <div>
                                <p className="text-white text-sm font-semibold flex items-center gap-2"><Lock size={14} className="text-gray-500" /> Password</p>
                                <p className="text-gray-600 text-xs mt-0.5">Manage your account password</p>
                            </div>
                        </div>
                        {[
                            { key: 'currentPassword', label: 'Current Password', placeholder: '••••••••' },
                            { key: 'newPassword', label: 'New Password', placeholder: '••••••••' },
                            { key: 'confirmPassword', label: 'Confirm New Password', placeholder: '••••••••' },
                        ].map(f => (
                            <div key={f.key}>
                                <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">{f.label}</label>
                                <input type="password" value={passwords[f.key]} onChange={e => setPasswords({ ...passwords, [f.key]: e.target.value })}
                                    placeholder={f.placeholder}
                                    className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600" />
                            </div>
                        ))}
                        {pwError && <p className="text-red-400 text-sm">{pwError}</p>}
                        {pwSuccess && <p className="text-emerald-400 text-sm">Password changed successfully!</p>}
                        <button type="submit" disabled={pwLoading}
                            className="px-6 py-2.5 bg-white/5 hover:bg-white/8 border border-white/8 text-white text-sm font-semibold rounded-xl transition-all disabled:opacity-60">
                            {pwLoading ? 'Changing...' : 'Change Password'}
                        </button>
                    </form>
                </div>
            </Section>

            {/* Notifications */}
            <Section icon={Bell} title="Notifications" color="text-yellow-400">
                <div className="space-y-4">
                    {[
                        { key: 'email', label: 'Email Notifications', desc: 'Receive project updates and system alerts via email.' },
                        { key: 'push', label: 'Push Notifications', desc: 'Receive real-time alerts on your browser or mobile device.' },
                    ].map(n => (
                        <div key={n.key} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                            <div>
                                <p className="text-white text-sm font-medium">{n.label}</p>
                                <p className="text-gray-600 text-xs mt-0.5">{n.desc}</p>
                            </div>
                            <button onClick={() => setNotifications(prev => ({ ...prev, [n.key]: !prev[n.key] }))}
                                className={`relative w-12 h-6 rounded-full transition-all ${notifications[n.key] ? 'bg-indigo-500' : 'bg-white/10'}`}>
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notifications[n.key] ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                    ))}
                </div>
            </Section>
        </div>
    );
}
