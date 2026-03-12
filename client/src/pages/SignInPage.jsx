import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn, UserPlus, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SignInPage() {
    const [tab, setTab] = useState('login'); // 'login' | 'register'
    const [showPwd, setShowPwd] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [loginForm, setLoginForm] = useState({ email: '', password: '' });
    const [regForm, setRegForm] = useState({ name: '', email: '', password: '', confirm: '' });

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(''); setSuccess(''); setLoading(true);
        try {
            await login(loginForm.email, loginForm.password);
            setSuccess('Welcome back! Redirecting…');
            setTimeout(() => navigate('/'), 1200);
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');
        if (regForm.password !== regForm.confirm) {
            return setError('Passwords do not match.');
        }
        setLoading(true);
        try {
            await register(regForm.name, regForm.email, regForm.password);
            setSuccess('Account created! Redirecting…');
            setTimeout(() => navigate('/'), 1200);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-dark-900 flex items-center justify-center px-4 pt-16 pb-12 relative overflow-hidden">
            {/* Background glow orbs */}
            <div className="absolute w-96 h-96 rounded-full bg-primary-600/15 blur-3xl -top-20 -left-20 pointer-events-none" />
            <div className="absolute w-96 h-96 rounded-full bg-accent-pink/10 blur-3xl bottom-0 right-0 pointer-events-none" />

            {/* Animated grid */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(91,110,245,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(91,110,245,0.5) 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}
            />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="w-full max-w-md relative z-10"
            >
                {/* Back link */}
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors"
                >
                    <ArrowLeft size={15} /> Back to Home
                </Link>

                {/* Card */}
                <div className="glass-card rounded-3xl border border-white/10 overflow-hidden">
                    {/* Tab Bar */}
                    <div className="flex border-b border-white/10">
                        {[
                            { key: 'login', label: 'Sign In', icon: LogIn },
                            { key: 'register', label: 'Register', icon: UserPlus },
                        ].map(({ key, label, icon: Icon }) => (
                            <button
                                key={key}
                                onClick={() => { setTab(key); setError(''); setSuccess(''); }}
                                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-all duration-300 ${tab === key
                                        ? 'text-white border-b-2 border-primary-500 bg-primary-500/5'
                                        : 'text-gray-500 hover:text-gray-300'
                                    }`}
                            >
                                <Icon size={15} /> {label}
                            </button>
                        ))}
                    </div>

                    <div className="p-8">
                        {/* Logo */}
                        <div className="text-center mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-btn-gradient flex items-center justify-center font-display font-bold text-2xl mx-auto mb-3 shadow-glow-primary">
                                P
                            </div>
                            <h1 className="font-display font-bold text-2xl text-white">
                                {tab === 'login' ? 'Welcome Back' : 'Create Account'}
                            </h1>
                            <p className="text-gray-400 text-sm mt-1">
                                {tab === 'login'
                                    ? 'Sign in to your Pranesh Tech client portal'
                                    : 'Join the Pranesh Tech client portal'}
                            </p>
                        </div>

                        {/* Status Messages */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 px-4 py-3 rounded-xl border border-red-400/20 mb-5"
                                >
                                    <AlertCircle size={15} /> {error}
                                </motion.div>
                            )}
                            {success && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 px-4 py-3 rounded-xl border border-green-400/20 mb-5"
                                >
                                    <CheckCircle size={15} /> {success}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* ── LOGIN FORM ── */}
                        <AnimatePresence mode="wait">
                            {tab === 'login' && (
                                <motion.form
                                    key="login"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.3 }}
                                    onSubmit={handleLogin}
                                    className="space-y-4"
                                >
                                    <div>
                                        <label className="text-gray-400 text-xs mb-1.5 block uppercase tracking-wider">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={loginForm.email}
                                            onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                                            required
                                            placeholder="you@example.com"
                                            className="input-field"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-gray-400 text-xs mb-1.5 block uppercase tracking-wider">
                                            Password
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showPwd ? 'text' : 'password'}
                                                value={loginForm.password}
                                                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                                                required
                                                placeholder="••••••••"
                                                className="input-field pr-11"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPwd(!showPwd)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                            >
                                                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                        <div className="text-right mt-1.5">
                                            <button type="button" className="text-primary-400 text-xs hover:text-primary-300 transition-colors">
                                                Forgot password?
                                            </button>
                                        </div>
                                    </div>

                                    <motion.button
                                        type="submit"
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="btn-primary w-full justify-center py-3.5 text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {loading ? (
                                            <span className="flex items-center gap-2">
                                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Signing in…
                                            </span>
                                        ) : (
                                            <><LogIn size={16} /> Sign In</>
                                        )}
                                    </motion.button>
                                </motion.form>
                            )}

                            {/* ── REGISTER FORM ── */}
                            {tab === 'register' && (
                                <motion.form
                                    key="register"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    onSubmit={handleRegister}
                                    className="space-y-4"
                                >
                                    <div>
                                        <label className="text-gray-400 text-xs mb-1.5 block uppercase tracking-wider">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            value={regForm.name}
                                            onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                                            required
                                            placeholder="John Doe"
                                            className="input-field"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-gray-400 text-xs mb-1.5 block uppercase tracking-wider">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={regForm.email}
                                            onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                                            required
                                            placeholder="you@example.com"
                                            className="input-field"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-gray-400 text-xs mb-1.5 block uppercase tracking-wider">
                                            Password
                                        </label>
                                        <div className="relative">
                                            <input
                                                type={showPwd ? 'text' : 'password'}
                                                value={regForm.password}
                                                onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                                                required
                                                minLength={6}
                                                placeholder="Min 6 characters"
                                                className="input-field pr-11"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPwd(!showPwd)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                            >
                                                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-gray-400 text-xs mb-1.5 block uppercase tracking-wider">
                                            Confirm Password
                                        </label>
                                        <input
                                            type="password"
                                            value={regForm.confirm}
                                            onChange={(e) => setRegForm({ ...regForm, confirm: e.target.value })}
                                            required
                                            placeholder="Re-enter password"
                                            className="input-field"
                                        />
                                    </div>

                                    <motion.button
                                        type="submit"
                                        disabled={loading}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="btn-primary w-full justify-center py-3.5 text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {loading ? (
                                            <span className="flex items-center gap-2">
                                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Creating account…
                                            </span>
                                        ) : (
                                            <><UserPlus size={16} /> Create Account</>
                                        )}
                                    </motion.button>
                                </motion.form>
                            )}
                        </AnimatePresence>

                        {/* Divider */}
                        <div className="flex items-center gap-3 my-6">
                            <div className="flex-1 h-px bg-white/10" />
                            <span className="text-gray-600 text-xs">or</span>
                            <div className="flex-1 h-px bg-white/10" />
                        </div>

                        {/* Switch tab hint */}
                        <p className="text-center text-gray-500 text-sm">
                            {tab === 'login' ? (
                                <>Don't have an account?{' '}
                                    <button onClick={() => setTab('register')} className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
                                        Register here
                                    </button>
                                </>
                            ) : (
                                <>Already have an account?{' '}
                                    <button onClick={() => setTab('login')} className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
                                        Sign in
                                    </button>
                                </>
                            )}
                        </p>
                    </div>
                </div>

                <p className="text-center text-gray-600 text-xs mt-6">
                    By signing in, you agree to our{' '}
                    <span className="text-gray-400 hover:text-white cursor-pointer transition-colors">Terms</span>
                    {' & '}
                    <span className="text-gray-400 hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                </p>
            </motion.div>
        </main>
    );
}
