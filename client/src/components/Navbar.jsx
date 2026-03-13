import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogIn } from 'lucide-react';
import api from '../utils/api';

const navLinks = [
    { name: 'Home', href: '/', isRoute: true },
    { name: 'Project', href: '/projects', isRoute: true },
    { name: 'Services', href: '/services', isRoute: true },
    { name: 'Contact', href: '/contact', isRoute: true },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [brandName, setBrandName] = useState('Pranesh Tech');
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        api.get('/system/settings')
            .then(({ data }) => { if (data?.data?.navbarBrandName) setBrandName(data.data.navbarBrandName); })
            .catch(() => {});
    }, []);

    // Close mobile menu on route change
    useEffect(() => { setMenuOpen(false); }, [location.pathname]);

    const isActive = (href) => location.pathname === href;

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ position: 'relative' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-dark-800/90 backdrop-blur-xl border-b border-white/5 shadow-card'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-btn-gradient flex items-center justify-center font-display font-bold text-sm shadow-glow-primary group-hover:scale-110 transition-transform duration-300">
                            {brandName?.[0] || 'P'}
                        </div>
                        <span className="font-display font-semibold text-white text-lg">
                            {brandName}
                        </span>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={`relative text-sm font-medium transition-colors duration-200 group ${isActive(link.href) ? 'text-white' : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                {link.name}
                                {/* Active underline */}
                                <span
                                    className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-btn-gradient transition-all duration-300 ${isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                                        }`}
                                />
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <Link to="/client/login">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary-500/50 text-primary-300 text-sm font-medium hover:bg-primary-500/10 hover:border-primary-500 transition-all duration-300"
                            >
                                <LogIn size={15} />
                                Client Login
                            </motion.button>
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-dark-800/95 backdrop-blur-xl border-t border-white/5"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive(link.href)
                                            ? 'bg-primary-500/10 text-white border border-primary-500/30'
                                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-2">
                                <Link
                                    to="/client/login"
                                    className="flex items-center gap-2 w-full px-4 py-3 rounded-xl border border-primary-500/40 text-primary-300 text-sm font-medium hover:bg-primary-500/10 transition-all duration-200 justify-center"
                                >
                                    <LogIn size={15} />
                                    Client Login
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
