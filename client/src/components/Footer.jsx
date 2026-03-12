import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

const XIcon = ({ size = 24, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

const footerLinks = {
    Technologies: ['React & Next.js', 'Node.js Ecosystem', 'MongoDB & SQL', 'Tailwind CSS', 'AWS & Cloud Infrastructure'],
    Services: ['Web Development', 'Mobile Apps', 'UI/UX Design', 'SEO Optimization', 'Cloud Solutions'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

const socials = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: XIcon, href: '#', label: 'X' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
    const [content, setContent] = useState({
        footerDescription: 'Building scalable, high-performance web applications with cutting-edge technologies.',
        githubUrl: '#',
        twitterUrl: '#',
        linkedinUrl: '#',
        instagramUrl: '#'
    });

    useEffect(() => {
        api.get('/system/settings')
            .then(({ data }) => {
                if(data?.data?.siteContent) setContent(prev => ({...prev, ...data.data.siteContent}));
            })
            .catch(() => {});
    }, []);

    const loadedSocials = [
        { icon: Github, href: content.githubUrl, label: 'GitHub' },
        { icon: XIcon, href: content.twitterUrl, label: 'X' },
        { icon: Linkedin, href: content.linkedinUrl, label: 'LinkedIn' },
        { icon: Instagram, href: content.instagramUrl, label: 'Instagram' },
    ];

    return (
        <footer className="bg-dark-900 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 rounded-lg bg-btn-gradient flex items-center justify-center font-display font-bold shadow-glow-primary">
                                P
                            </div>
                            <span className="font-display font-semibold text-white text-xl">Pranesh Tech</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
                            {content.footerDescription}
                        </p>
                        <div className="flex items-center gap-3">
                            {loadedSocials.map(({ icon: Icon, href, label }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-gray-400 hover:text-white border border-white/10 hover:border-primary-500/50 transition-all duration-300"
                                >
                                    <Icon size={16} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">
                                {category}
                            </h3>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1 group"
                                        >
                                            {link}
                                            <ArrowUpRight
                                                size={12}
                                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                            />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Pranesh Tech. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-sm">
                        Built with React, Node.js & MongoDB
                    </p>
                </div>
            </div>
        </footer>
    );
}
