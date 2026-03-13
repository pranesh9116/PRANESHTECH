import React, { useEffect, useState } from 'react';
import { Shield, Bell, Lock, Save, Loader2, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';
import api from '../api';

export default function SettingsPage() {
    const [notifications, setNotifications] = useState({ email: true, push: false });
    const [notifLoading, setNotifLoading] = useState(false);
    const [notifSaved, setNotifSaved] = useState(false);

    const [twoFA, setTwoFA] = useState(false);
    const [twoFALoading, setTwoFALoading] = useState(false);
    const [twoFASaved, setTwoFASaved] = useState(false);

    useEffect(() => {
        api.get('/client/settings').then(({ data }) => {
            const c = data.data;
            if (c.notifications) setNotifications(c.notifications);
            if (typeof c.twoFA === 'boolean') setTwoFA(c.twoFA);
        }).catch(() => {});
    }, []);



    const handleSaveNotifications = async () => {
        setNotifLoading(true);
        try {
            await api.put('/client/settings', { notifications });
            setNotifSaved(true);
            setTimeout(() => setNotifSaved(false), 2500);
        } catch { } finally { setNotifLoading(false); }
    };

    const handleToggle2FA = async () => {
        const next = !twoFA;
        setTwoFA(next);
        setTwoFALoading(true);
        try {
            await api.put('/client/settings', { twoFA: next });
            setTwoFASaved(true);
            setTimeout(() => setTwoFASaved(false), 2500);
        } catch { setTwoFA(!next); }
        finally { setTwoFALoading(false); }
    };

    const inputClass = "w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 pr-11 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600 transition-all";

    const Section = ({ icon: Icon, title, color = 'text-indigo-400', children }) => (
        <div>
            <h2 className={`text-base font-bold flex items-center gap-2 mb-3 ${color}`}>
                <Icon size={16} /> {title}
            </h2>
            <div className="bg-[#13131f] border border-white/5 rounded-2xl p-6">{children}</div>
        </div>
    );

    return (
        <div className="space-y-7 max-w-2xl">
            <div>
                <h1 className="text-2xl font-bold text-white">Settings</h1>
                <p className="text-gray-500 text-sm mt-1">Manage your security and notification preferences.</p>
            </div>

            {/* ── Two-Factor Authentication ── */}
            <Section icon={Shield} title="Two-Factor Authentication" color="text-violet-400">
                <div className="flex items-start justify-between gap-6">
                    <div>
                        <p className="text-white text-sm font-semibold">Enable 2FA</p>
                        <p className="text-gray-500 text-xs mt-1 max-w-xs">
                            Add an extra layer of security to your account. When enabled, you'll need a verification code each time you sign in.
                        </p>
                        {twoFASaved && (
                            <p className="flex items-center gap-1.5 text-emerald-400 text-xs mt-2">
                                <CheckCircle size={13} /> Saved!
                            </p>
                        )}
                    </div>
                    <button
                        onClick={handleToggle2FA}
                        disabled={twoFALoading}
                        className={`relative flex-shrink-0 w-12 h-6 rounded-full transition-all ${twoFA ? 'bg-violet-500' : 'bg-white/10'} disabled:opacity-60`}
                        aria-checked={twoFA}
                    >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${twoFA ? 'left-7' : 'left-1'}`} />
                    </button>
                </div>
            </Section>



            {/* ── Notifications ── */}
            <Section icon={Bell} title="Notifications" color="text-yellow-400">
                <div className="space-y-4">
                    {[
                        { key: 'email', label: 'Email Notifications', desc: 'Receive project updates and system alerts via email.' },
                        { key: 'push', label: 'Push Notifications', desc: 'Receive real-time alerts on your browser or mobile device.' },
                    ].map(n => (
                        <div key={n.key} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                            <div>
                                <p className="text-white text-sm font-medium">{n.label}</p>
                                <p className="text-gray-600 text-xs mt-0.5">{n.desc}</p>
                            </div>
                            <button onClick={() => setNotifications(prev => ({ ...prev, [n.key]: !prev[n.key] }))}
                                className={`relative flex-shrink-0 w-12 h-6 rounded-full transition-all ${notifications[n.key] ? 'bg-indigo-500' : 'bg-white/10'}`}>
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${notifications[n.key] ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                    ))}
                    <button onClick={handleSaveNotifications} disabled={notifLoading}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white text-sm font-semibold rounded-xl transition-all mt-2 disabled:opacity-60">
                        {notifLoading ? <Loader2 size={14} className="animate-spin" /> : notifSaved ? <CheckCircle size={14} /> : <Save size={14} />}
                        {notifSaved ? 'Saved!' : 'Save Notifications'}
                    </button>
                </div>
            </Section>
        </div>
    );
}
