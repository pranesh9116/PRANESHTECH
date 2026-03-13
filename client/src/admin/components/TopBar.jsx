import React, { useState, useEffect, useRef } from 'react';
import { Bell, Search, Mail, DollarSign, CheckCircle, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function TopBar({ title, collapsed }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const offset = collapsed ? 'lg:ml-16' : 'lg:ml-60';
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showPopup, setShowPopup] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const popupRef = useRef(null);
    const profileRef = useRef(null);

    const loadNotifications = () => {
        api.get('/system/notifications').then(({ data }) => {
            if (data.success) {
                setNotifications(data.data || []);
                setUnreadCount(data.count || 0);
            }
        }).catch(() => {});
    };

    useEffect(() => {
        loadNotifications();
        const interval = setInterval(loadNotifications, 60000); // Check every minute
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popupRef.current && !popupRef.current.contains(event.target)) {
                setShowPopup(false);
            }
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setShowProfile(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const markAsRead = async (id) => {
        try {
            await api.put(`/system/notifications/${id}/read`);
            setNotifications(prev => prev.filter(n => n._id !== id));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch {}
    };

    const getIcon = (type) => {
        if (type === 'proposal') return <DollarSign size={14} className="text-accent-cyan" />;
        return <Mail size={14} className="text-primary-400" />;
    };

    return (
        <header className={`fixed top-0 right-0 left-0 ${offset} z-20 transition-all duration-300 bg-dark-900/80 backdrop-blur-md border-b border-dark-700`}>
            <div className="flex items-center justify-between px-6 h-16">
                <div className="flex items-center gap-4">
                    <h1 className="text-white font-semibold text-lg hidden sm:block">{title}</h1>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative hidden md:block">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-dark-800 border border-dark-600 rounded-xl pl-9 pr-4 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-primary-500/50 w-48 transition-all focus:ring-2 focus:ring-primary-500/20"
                        />
                    </div>
                    <div className="relative" ref={popupRef}>
                        <button 
                            onClick={() => setShowPopup(!showPopup)}
                            className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white relative transition-colors"
                        >
                            <Bell size={16} />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary-500 text-[9px] font-bold text-white shadow-glow-primary">
                                    {unreadCount > 9 ? '9+' : unreadCount}
                                </span>
                            )}
                        </button>

                        <AnimatePresence>
                            {showPopup && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-0 top-12 w-80 bg-dark-800 border border-dark-600 rounded-2xl shadow-2xl overflow-hidden z-50 flex flex-col max-h-[400px]"
                                >
                                    <div className="flex items-center justify-between px-4 py-3 border-b border-dark-700 bg-dark-900/50">
                                        <h3 className="text-sm font-semibold text-white">Notifications</h3>
                                        <span className="text-xs text-primary-400 font-medium">{unreadCount} unread</span>
                                    </div>
                                    
                                    <div className="overflow-y-auto flex-1 p-2 space-y-1">
                                        {notifications.length === 0 ? (
                                            <div className="py-8 text-center text-gray-500 text-sm flex flex-col items-center justify-center gap-2">
                                                <CheckCircle size={24} className="text-dark-600" />
                                                <p>All caught up!</p>
                                            </div>
                                        ) : (
                                            notifications.map(notif => (
                                                <div key={notif._id} className="group relative flex gap-3 p-3 hover:bg-white/5 rounded-xl transition-colors">
                                                    <div className="w-8 h-8 rounded-full bg-dark-900 border border-dark-600 flex items-center justify-center flex-shrink-0">
                                                        {getIcon(notif.type)}
                                                    </div>
                                                    <div className="flex-1 min-w-0 pr-6">
                                                        <p className="text-sm text-white font-medium truncate">
                                                            {notif.type === 'proposal' ? 'New Proposal Request' : 'New Contact Message'}
                                                        </p>
                                                        <p className="text-xs text-gray-400 truncate mt-0.5">
                                                            From <span className="text-gray-300">{notif.name}</span>
                                                        </p>
                                                        <p className="text-[10px] text-gray-500 mt-1">
                                                            {new Date(notif.createdAt).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <button 
                                                        onClick={() => markAsRead(notif._id)}
                                                        title="Mark as read"
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-green-400 hover:bg-green-400/10 rounded-lg transition-all"
                                                    >
                                                        <CheckCircle size={14} />
                                                    </button>
                                                    <Link 
                                                        to={notif.type === 'proposal' ? '/admin/proposals' : '/admin/content'} 
                                                        onClick={() => setShowPopup(false)}
                                                        className="absolute inset-0 z-0"
                                                    />
                                                </div>
                                            ))
                                        )}
                                    </div>
                                    <div className="p-2 border-t border-dark-700 bg-dark-900/50">
                                        <Link 
                                            to="/admin/content" 
                                            onClick={() => setShowPopup(false)}
                                            className="block w-full text-center py-2 text-xs font-medium text-gray-400 hover:text-white transition-colors"
                                        >
                                            View All in Site Content
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    {/* Profile Icon with Dropdown */}
                    <div className="relative" ref={profileRef}>
                        <button
                            onClick={() => setShowProfile(!showProfile)}
                            className="w-9 h-9 rounded-full bg-btn-gradient flex items-center justify-center text-sm font-bold shadow-glow-primary hover:shadow-glow-pink transition-shadow cursor-pointer"
                            title="My Profile"
                        >
                            {user?.name?.[0]?.toUpperCase() || 'A'}
                        </button>

                        <AnimatePresence>
                            {showProfile && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-0 top-12 w-52 bg-dark-800 border border-dark-600 rounded-2xl shadow-2xl overflow-hidden z-50"
                                >
                                    <div className="px-4 py-3 border-b border-dark-700 bg-dark-900/50">
                                        <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                                        <p className="text-xs text-gray-500 truncate mt-0.5">{user?.email}</p>
                                    </div>
                                    <div className="p-2 space-y-1">
                                        <Link
                                            to="/admin/profile"
                                            onClick={() => setShowProfile(false)}
                                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                                        >
                                            <User size={15} /> My Profile
                                        </Link>
                                        <button
                                            onClick={() => { logout(); navigate('/admin/login'); }}
                                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all w-full"
                                        >
                                            <LogOut size={15} /> Logout
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </header>
    );
}
