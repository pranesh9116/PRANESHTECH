import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Lock, Mail, AlertCircle, Zap } from 'lucide-react';

export default function EmployeeLoginPage() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(form.email, form.password);
            navigate('/employee');
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4 relative overflow-hidden">
            {/* Multi-layer background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-900/5 rounded-full blur-[80px]" />
                {/* Animated grid lines */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'linear-gradient(#5b6ef5 1px, transparent 1px), linear-gradient(90deg, #5b6ef5 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            </div>

            <div className="relative w-full max-w-md">
                {/* Badge */}
                <div className="flex justify-center mb-8">
                    <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-semibold tracking-widest uppercase">
                        <Zap size={12} className="animate-pulse" />
                        Employee Portal
                    </div>
                </div>

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-btn-gradient mb-5 shadow-glow-primary">
                        <span className="font-bold text-2xl text-white">P</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-1 tracking-tight">Welcome back</h1>
                    <p className="text-gray-400 text-sm">Sign in to your Pranesh Tech workspace</p>
                </div>

                {/* Card */}
                <div className="bg-dark-800/80 backdrop-blur-xl border border-dark-600 rounded-2xl p-8 shadow-card relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-accent-purple/5 rounded-full blur-[40px] pointer-events-none" />

                    {error && (
                        <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3 mb-6 relative z-10">
                            <AlertCircle size={16} className="flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                        <div>
                            <label className="block text-gray-300 text-sm font-medium mb-2">Work Email</label>
                            <div className="relative">
                                <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    required
                                    placeholder="you@praneshtech.co"
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-primary-500/70 transition-all focus:ring-2 focus:ring-primary-500/20 placeholder-gray-600"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-gray-300 text-sm font-medium mb-2">Password</label>
                            <div className="relative">
                                <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type={showPw ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    required
                                    placeholder="••••••••"
                                    className="w-full bg-dark-900 border border-dark-600 rounded-xl py-3.5 pl-11 pr-11 text-white text-sm focus:outline-none focus:border-primary-500/70 transition-all focus:ring-2 focus:ring-primary-500/20 placeholder-gray-600"
                                />
                                <button type="button" onClick={() => setShowPw(!showPw)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-btn-gradient shadow-glow-primary hover:shadow-glow-pink text-white font-semibold rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
                        >
                            {loading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Signing in...
                                </>
                            ) : 'Sign In to Workspace'}
                        </button>
                    </form>
                </div>

                <p className="text-center text-gray-600 text-xs mt-6">
                    Restricted to authorized Pranesh Tech employees only.
                </p>
            </div>
        </div>
    );
}
