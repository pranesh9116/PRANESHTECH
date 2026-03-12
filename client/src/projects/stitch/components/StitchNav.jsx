import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { name: 'Home', href: '/stitch' },
    { name: 'Features', href: '/stitch/features' },
    { name: 'Pricing', href: '/stitch/pricing' },
    { name: 'About', href: '/stitch/about' },
    { name: 'Contact', href: '/stitch/contact' },
];

export default function StitchNav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => setOpen(false), [pathname]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'backdrop-blur-xl border-b'
                    : ''
            }`}
            style={{
                background: scrolled ? 'rgba(10,10,16,0.85)' : 'transparent',
                borderColor: 'rgba(255,255,255,0.06)',
            }}
        >
            <div className="s-container">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/stitch" className="flex items-center gap-2">
                        <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm"
                            style={{ background: 'linear-gradient(135deg,#6c63ff,#e040fb)' }}
                        >
                            S
                        </div>
                        <span className="s-display font-bold text-white text-lg tracking-tight">Stitch</span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map(({ name, href }) => (
                            <Link
                                key={name}
                                to={href}
                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                                style={{
                                    color: pathname === href ? '#6c63ff' : '#7a7a9a',
                                    background: pathname === href ? 'rgba(108,99,255,0.1)' : 'transparent',
                                }}
                            >
                                {name}
                            </Link>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        <Link to="/stitch/contact" className="s-btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                            Sign In
                        </Link>
                        <Link to="/stitch/contact" className="s-btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile menu btn */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden p-2 rounded-lg"
                        style={{ color: '#7a7a9a' }}
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden border-t"
                        style={{
                            background: 'rgba(10,10,16,0.97)',
                            borderColor: 'rgba(255,255,255,0.06)',
                            backdropFilter: 'blur(20px)',
                        }}
                    >
                        <div className="s-container py-4 flex flex-col gap-1">
                            {navLinks.map(({ name, href }) => (
                                <Link
                                    key={name}
                                    to={href}
                                    className="px-4 py-3 rounded-xl text-sm font-medium"
                                    style={{ color: pathname === href ? '#6c63ff' : '#7a7a9a' }}
                                >
                                    {name}
                                </Link>
                            ))}
                            <div className="flex gap-3 mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                                <Link to="/stitch/contact" className="s-btn-outline flex-1 justify-center" style={{ padding: '0.6rem' }}>Sign In</Link>
                                <Link to="/stitch/contact" className="s-btn-primary flex-1 justify-center" style={{ padding: '0.6rem' }}>Get Started</Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
