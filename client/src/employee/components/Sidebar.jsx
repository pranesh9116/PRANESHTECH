import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard, FolderKanban, HardDrive, Bell,
    LogOut, Menu, X, Wifi, WifiOff, ChevronDown
} from 'lucide-react';

const navItems = [
    { to: '/employee', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/employee/projects', icon: FolderKanban, label: 'My Projects' },
    { to: '/employee/files', icon: HardDrive, label: 'File Manager' },
    { to: '/employee/inbox', icon: Bell, label: 'Inbox' },
];

export default function EmployeeSidebar({ mobileOpen, setMobileOpen, notifications = 0 }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [available, setAvailable] = useState(true);

    const handleLogout = () => { logout(); navigate('/employee/login'); };

    const Content = () => (
        <div className="flex flex-col h-full overflow-hidden">
            {/* Logo */}
            <div className="flex items-center gap-3 px-5 py-5 border-b border-white/5 flex-shrink-0">
                <div className="w-9 h-9 rounded-xl bg-btn-gradient flex items-center justify-center font-bold text-base flex-shrink-0 shadow-glow-primary text-white">P</div>
                <div>
                    <p className="font-semibold text-white text-sm">Pranesh Tech</p>
                    <p className="text-[10px] text-primary-400 font-semibold tracking-widest uppercase">Workspace</p>
                </div>
            </div>

            {/* Profile Mini Card */}
            <div className="mx-3 mt-4 mb-2 p-3 rounded-xl bg-dark-700/60 border border-dark-600/60 relative overflow-hidden flex-shrink-0">
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary-500/10 rounded-full blur-[20px]" />
                <div className="flex items-center gap-3 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-btn-gradient flex items-center justify-center text-sm font-bold text-white shadow-glow-primary flex-shrink-0">
                        {user?.name?.[0]?.toUpperCase() || 'E'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{user?.name || 'Employee'}</p>
                        <p className="text-[10px] text-gray-500 truncate">{user?.email}</p>
                    </div>
                </div>
                {/* Available toggle */}
                <button
                    onClick={() => setAvailable(!available)}
                    className={`mt-3 w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${available
                        ? 'bg-green-500/15 text-green-400 border border-green-500/20'
                        : 'bg-gray-500/10 text-gray-400 border border-gray-500/20'}`}
                >
                    {available ? <Wifi size={11} /> : <WifiOff size={11} />}
                    {available ? 'Available' : 'Busy'}
                    <ChevronDown size={10} className="ml-auto opacity-50" />
                </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
                {navItems.map(({ to, icon: Icon, label, end }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20 shadow-[inset_0_0_20px_rgba(91,110,245,0.07)]'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`
                        }
                    >
                        <Icon size={17} className="flex-shrink-0" />
                        <span>{label}</span>
                        {label === 'Inbox' && notifications > 0 && (
                            <span className="ml-auto w-5 h-5 rounded-full bg-accent-pink text-white text-[10px] font-bold flex items-center justify-center">
                                {notifications}
                            </span>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="px-3 pb-4 border-t border-white/5 pt-4 flex-shrink-0">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all w-full"
                >
                    <LogOut size={17} />
                    Sign Out
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile toggle */}
            <button
                className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 rounded-xl bg-dark-800 border border-white/10 flex items-center justify-center text-gray-400"
                onClick={() => setMobileOpen(!mobileOpen)}
            >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            {mobileOpen && (
                <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
            )}

            {/* Mobile sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-dark-800 border-r border-dark-700 transform transition-transform duration-300 lg:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <Content />
            </aside>

            {/* Desktop sidebar */}
            <aside className="hidden lg:flex flex-col fixed inset-y-0 left-0 z-30 w-60 bg-dark-800 border-r border-dark-700">
                <Content />
            </aside>
        </>
    );
}
