import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard, Users, MessageSquare, Briefcase, FileText,
    Code, Settings, LogOut, ChevronLeft, ChevronRight, Menu, X,
    Building2, Network, ChevronDown, DollarSign
} from 'lucide-react';

const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/admin/content', icon: FileText, label: 'Site Content' },
    { to: '/admin/proposals', icon: DollarSign, label: 'Proposals' },
    { to: '/admin/users', icon: Users, label: 'User Management' },
    { to: '/admin/client-data', icon: Network, label: 'Client Portal' },
    { to: '/admin/employee-data', icon: Network, label: 'Emp Tasks' },
    { to: '/admin/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar({ collapsed, setCollapsed }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => { logout(); navigate('/admin/login'); };

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className={`flex items-center gap-3 px-5 py-5 border-b border-white/5 ${collapsed ? 'justify-center' : ''}`}>
                <div className="w-8 h-8 rounded-lg bg-btn-gradient flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-glow-primary">
                    P
                </div>
                {!collapsed && (
                    <div>
                        <p className="font-semibold text-white text-sm">Pranesh Tech</p>
                        <p className="text-xs text-gray-500">Admin Panel</p>
                    </div>
                )}
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map(({ to, icon: Icon, label, end }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={end}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive
                                ? 'bg-primary-500/10 text-primary-400 border border-primary-500/30 shadow-[inset_0_0_20px_rgba(91,110,245,0.1)]'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            } ${collapsed ? 'justify-center' : ''}`
                        }
                        title={collapsed ? label : undefined}
                    >
                        <Icon size={18} className="flex-shrink-0" />
                        {!collapsed && <span>{label}</span>}
                    </NavLink>
                ))}
            </nav>

            {/* User + Logout */}
            <div className="px-3 pb-4 border-t border-white/5 pt-4">
                {!collapsed && (
                    <div className="flex items-center gap-3 px-3 py-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-btn-gradient flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-glow-primary">
                            {user?.name?.[0]?.toUpperCase() || 'A'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                )}
                <button
                    onClick={handleLogout}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all w-full ${collapsed ? 'justify-center' : ''}`}
                >
                    <LogOut size={18} />
                    {!collapsed && 'Logout'}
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

            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Mobile sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-dark-800 border-r border-dark-700 transform transition-transform duration-300 lg:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <SidebarContent />
            </aside>

            {/* Desktop sidebar */}
            <aside
                className={`hidden lg:flex flex-col fixed inset-y-0 left-0 z-30 bg-dark-800 border-r border-dark-700 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}
            >
                <SidebarContent />

                {/* Collapse toggle */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-dark-700 border border-dark-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                    {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
                </button>
            </aside>
        </>
    );
}
