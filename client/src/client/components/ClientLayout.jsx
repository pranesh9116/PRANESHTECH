import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard, FolderKanban, FileText, MessageSquare, Settings,
    LogOut, Bell, HelpCircle, User
} from 'lucide-react';

const navItems = [
    { to: '/client', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/client/projects', label: 'Projects', icon: FolderKanban },
    { to: '/client/invoices', label: 'Invoices', icon: FileText },
    { to: '/client/messages', label: 'Messages', icon: MessageSquare },
    { to: '/client/settings', label: 'Settings', icon: Settings },
];

export default function ClientLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showProfile, setShowProfile] = useState(false);
    const profileRef = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setShowProfile(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleLogout = () => { logout(); navigate('/client/login'); };

    return (
        <div className="flex min-h-screen bg-[#0d0d18] font-sans">
            {/* ── Sidebar ── */}
            <aside className="w-[210px] flex-shrink-0 bg-[#0f0f1e] border-r border-white/5 flex flex-col">
                {/* Brand */}
                <div className="px-5 py-6 flex items-center gap-3 border-b border-white/5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
                        <span className="text-white font-bold text-base">P</span>
                    </div>
                    <div>
                        <p className="text-white font-bold text-sm leading-none">Pranesh Tech</p>
                        <p className="text-indigo-400 text-[10px] font-medium mt-0.5">Client Dashboard</p>
                    </div>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-3 py-4 space-y-0.5">
                    {navItems.map(({ to, label, icon: Icon, end }) => (
                        <NavLink key={to} to={to} end={end}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
                                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/20'
                                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                                }`
                            }>
                            <Icon size={17} /> {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Support */}
                <div className="m-3 p-4 rounded-xl bg-indigo-600/10 border border-indigo-500/15">
                    <div className="flex items-center gap-2 mb-1">
                        <HelpCircle size={14} className="text-indigo-400" />
                        <p className="text-white text-xs font-semibold">Need Help?</p>
                    </div>
                    <p className="text-gray-500 text-[10px] mb-3">Our support team is available 24/7</p>
                    <button
                        onClick={() => navigate('/client/messages')}
                        className="w-full py-2 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/30 text-indigo-300 text-xs font-semibold transition-all">
                        Contact Support
                    </button>
                </div>

                {/* User footer */}
                <div className="px-3 py-4 border-t border-white/5">
                    <div className="flex items-center gap-3 px-2 py-2 rounded-xl cursor-pointer group">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                            {user?.name?.[0]?.toUpperCase() || 'C'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-xs font-semibold truncate">{user?.name || 'Client'}</p>
                            <p className="text-gray-500 text-[10px] truncate">{user?.company || 'Premium Account'}</p>
                        </div>
                        <button onClick={handleLogout} title="Logout" className="text-gray-600 hover:text-red-400 transition-colors">
                            <LogOut size={14} />
                        </button>
                    </div>
                </div>
            </aside>

            {/* ── Main content ── */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top bar */}
                <header className="h-16 border-b border-white/5 px-8 flex items-center justify-between flex-shrink-0 bg-[#0d0d18]/80 backdrop-blur-sm">
                    <div />
                    <div className="flex items-center gap-4">
                        <button className="relative w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                            <Bell size={17} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#0d0d18]" />
                        </button>
                        {/* Profile icon with dropdown */}
                        <div className="relative" ref={profileRef}>
                            <button
                                onClick={() => setShowProfile(!showProfile)}
                                className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5 border border-white/8 cursor-pointer hover:bg-white/8 transition-all"
                            >
                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs">
                                    {user?.name?.[0]?.toUpperCase() || 'C'}
                                </div>
                                <div className="text-right hidden sm:block">
                                    <p className="text-white text-xs font-semibold leading-none">{user?.name}</p>
                                    <p className="text-gray-500 text-[10px] mt-0.5">{user?.company || 'Premium Partner'}</p>
                                </div>
                            </button>

                            <AnimatePresence>
                                {showProfile && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute right-0 top-12 w-52 bg-[#13131f] border border-white/8 rounded-2xl shadow-2xl overflow-hidden z-50"
                                    >
                                        <div className="px-4 py-3 border-b border-white/5">
                                            <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                                            <p className="text-xs text-gray-500 truncate mt-0.5">{user?.email}</p>
                                        </div>
                                        <div className="p-2 space-y-1">
                                            <Link
                                                to="/client/profile"
                                                onClick={() => setShowProfile(false)}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                                            >
                                                <User size={14} /> My Profile
                                            </Link>
                                            <button
                                                onClick={handleLogout}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all w-full"
                                            >
                                                <LogOut size={14} /> Logout
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
