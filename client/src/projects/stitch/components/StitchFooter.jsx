import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const XIcon = ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

export default function StitchFooter() {
    return (
        <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0a0a10' }}>
            <div className="s-container py-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Brand */}
                    <Link to="/stitch" className="flex items-center gap-2">
                        <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm"
                            style={{ background: 'linear-gradient(135deg,#6c63ff,#e040fb)' }}
                        >
                            S
                        </div>
                        <span className="s-display font-bold text-white text-lg">Stitch</span>
                    </Link>

                    {/* Links */}
                    <nav className="flex flex-wrap items-center gap-6">
                        {[
                            { label: 'Home', to: '/stitch' },
                            { label: 'Features', to: '/stitch/features' },
                            { label: 'Pricing', to: '/stitch/pricing' },
                            { label: 'About', to: '/stitch/about' },
                            { label: 'Contact', to: '/stitch/contact' },
                        ].map(({ label, to }) => (
                            <Link key={label} to={to} className="text-sm transition-colors duration-200"
                                style={{ color: '#7a7a9a' }}
                                onMouseEnter={e => e.target.style.color = '#e8e8f0'}
                                onMouseLeave={e => e.target.style.color = '#7a7a9a'}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>

                    {/* Socials */}
                    <div className="flex items-center gap-3">
                        {[
                            { icon: Github, label: 'GitHub' },
                            { icon: XIcon, label: 'X' },
                            { icon: Linkedin, label: 'LinkedIn' },
                            { icon: Instagram, label: 'Instagram' },
                        ].map(({ icon: Icon, label }) => (
                            <a
                                key={label}
                                href="#"
                                aria-label={label}
                                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
                                style={{
                                    color: '#7a7a9a',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    background: 'rgba(255,255,255,0.02)',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.color = '#e8e8f0';
                                    e.currentTarget.style.borderColor = 'rgba(108,99,255,0.4)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.color = '#7a7a9a';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                                }}
                            >
                                <Icon size={16} />
                            </a>
                        ))}
                    </div>
                </div>

                <div
                    className="mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.04)', color: '#7a7a9a' }}
                >
                    <p>© {new Date().getFullYear()} Stitch. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
