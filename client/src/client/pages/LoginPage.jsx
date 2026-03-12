import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Lock, Mail, AlertCircle, Rocket, CheckCircle } from 'lucide-react';
import api from '../api';

export default function ClientLoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', company: '' });
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            if (isLogin) {
                await login(form.email, form.password);
                navigate('/client');
            } else {
                // Register
                const payload = { ...form };
                delete payload.phone; delete payload.company; // ensure basic fields are kept
                // the backend actually supports phone/company if the schema allows it, let's just pass all!
                await api.post('/client/auth/register', form);
                setSuccess('Account created successfully! Please sign in.');
                setIsLogin(true);
                setForm({ name: '', email: form.email, password: '', phone: '', company: '' });
            }
        } catch (err) {
            setError(err.response?.data?.message || (isLogin ? 'Login failed.' : 'Registration failed.'));
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setError('');
        setSuccess('');
    };

    return (
        <div className="min-h-screen bg-[#0d0d18] flex items-center justify-center px-4 py-12 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-violet-600/8 rounded-full blur-[120px]" />
                <div className="absolute inset-0 opacity-[0.02]"
                    style={{ backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            </div>

            <div className="relative w-full max-w-md z-10">
                {/* Badge */}
                <div className="flex justify-center mb-6 mt-4">
                    <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold tracking-widest uppercase">
                        <Rocket size={12} className="animate-pulse" /> Client Portal
                    </div>
                </div>

                {/* Logo & Headers */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 mb-5 shadow-lg shadow-indigo-500/30">
                        <span className="font-bold text-2xl text-white">P</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                        {isLogin ? 'Welcome back' : 'Get Started'}
                    </h1>
                    <p className="text-gray-400 text-sm">
                        {isLogin ? 'Sign in to your Pranesh Tech portal' : 'Create an account to manage your projects'}
                    </p>
                </div>

                {/* Card */}
                <div className="bg-[#13131f]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

                    {error && (
                        <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 mb-6">
                            <AlertCircle size={16} className="flex-shrink-0" /> {error}
                        </div>
                    )}

                    {success && (
                        <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-3 mb-6">
                            <CheckCircle size={16} className="flex-shrink-0" /> {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-1.5">Full Name *</label>
                                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                                    className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/60 transition-all focus:ring-2 focus:ring-indigo-500/20 placeholder-gray-600"
                                    placeholder="Jane Doe" />
                            </div>
                        )}

                        <div>
                            <label className="block text-gray-300 text-sm font-medium mb-1.5">Email Address *</label>
                            <div className="relative">
                                <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
                                    className={`w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-indigo-500/60 transition-all focus:ring-2 focus:ring-indigo-500/20 placeholder-gray-600`}
                                    placeholder="you@company.com" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-300 text-sm font-medium mb-1.5">Password *</label>
                            <div className="relative">
                                <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8}
                                    className={`w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 pl-11 pr-11 text-white text-sm focus:outline-none focus:border-indigo-500/60 transition-all focus:ring-2 focus:ring-indigo-500/20 placeholder-gray-600`}
                                    placeholder="••••••••" />
                                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        {!isLogin && (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-1.5">Company</label>
                                    <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                                        className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/60 transition-all focus:ring-2 focus:ring-indigo-500/20 placeholder-gray-600"
                                        placeholder="Acme Inc." />
                                </div>
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-1.5">Phone</label>
                                    <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                        className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/60 transition-all focus:ring-2 focus:ring-indigo-500/20 placeholder-gray-600"
                                        placeholder="+1 234..." />
                                </div>
                            </div>
                        )}

                        <button type="submit" disabled={loading} className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 shadow-lg shadow-indigo-500/25 text-white font-semibold rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4">
                            {loading ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {isLogin ? 'Signing in...' : 'Registering...'}</> : (isLogin ? 'Sign In to Dashboard' : 'Create Account')}
                        </button>
                    </form>

                    <p className="text-center text-gray-400 text-sm mt-6">
                        {isLogin ? "Don't have an account?" : 'Already registered?'}
                        <button type="button" onClick={toggleMode} className="ml-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                            {isLogin ? 'Get Started' : 'Sign In'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
