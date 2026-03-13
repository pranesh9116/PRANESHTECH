import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle, AlertCircle, Clock, Github, Linkedin, Instagram, User, FileText } from 'lucide-react';
import axios from 'axios';

const XIcon = ({ size = 24, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
);

export default function ContactSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error'
    const [contactSettings, setContactSettings] = useState({
        heading: 'Get in Touch',
        subheading: "We'd love to hear from you.",
        address: '123 Innovation Ave,\nBangalore, 560001',
        officeHours: 'Mon - Fri, 9 AM - 6 PM',
    });
    const [brandName, setBrandName] = useState('Pranesh Tech');
    const [contactInfo, setContactInfo] = useState({ phone: '+91 98765 43210', email: 'hello@praneshtech.co' });
    const [socials, setSocials] = useState({ githubUrl: '#', twitterUrl: '#', linkedinUrl: '#', instagramUrl: '#' });

    useEffect(() => {
        axios.get('/api/system/settings').then(({ data }) => {
            if (data?.data) {
                if (data.data.contactSection) setContactSettings(prev => ({ ...prev, ...data.data.contactSection }));
                if (data.data.navbarBrandName) setBrandName(data.data.navbarBrandName);
                if (data.data.siteContent) {
                    setContactInfo({ 
                        phone: data.data.siteContent.contactPhone || contactInfo.phone,
                        email: data.data.siteContent.contactEmail || contactInfo.email 
                    });
                    setSocials({
                        githubUrl: data.data.siteContent.githubUrl || '#',
                        twitterUrl: data.data.siteContent.twitterUrl || '#',
                        linkedinUrl: data.data.siteContent.linkedinUrl || '#',
                        instagramUrl: data.data.siteContent.instagramUrl || '#',
                    });
                }
            }
        }).catch(() => {});
    }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await axios.post('/api/contact', form);
            setStatus('success');
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-24 bg-dark-900 relative overflow-hidden min-h-[90vh] flex items-center">
            {/* Background glowing orbs */}
            <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary-900/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* ─── Left Column (Contact Details) ─── */}
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        style={{ position: 'relative' }}
                        className="space-y-10"
                    >
                        {/* Brand Logo (Optional inline display as per mockup) */}
                        <div className="flex items-center gap-2 mb-8">
                            <div className="w-6 h-6 rounded bg-gradient-to-tr from-gray-400 to-white flex items-center justify-center">
                                <span className="font-display font-bold text-dark-900 text-xs">{brandName[0]}</span>
                            </div>
                            <span className="font-display font-medium text-gray-300">{brandName}</span>
                        </div>

                        <h2 className="font-display font-medium text-5xl text-white tracking-tight mb-12">
                            {contactSettings.heading}
                        </h2>

                        <div className="space-y-8">
                            {/* Phone */}
                            <div>
                                <h4 className="text-white font-medium text-lg mb-1">Phone</h4>
                                <p className="text-gray-400 font-light tracking-wide">{contactInfo.phone}</p>
                            </div>

                            {/* Email */}
                            <div>
                                <h4 className="text-white font-medium text-lg mb-1">Email</h4>
                                <p className="text-gray-400 font-light tracking-wide">{contactInfo.email}</p>
                            </div>

                            {/* Address */}
                            <div>
                                <h4 className="text-white font-medium text-lg mb-1">Address</h4>
                                <p className="text-gray-400 font-light tracking-wide leading-relaxed whitespace-pre-wrap">
                                    {contactSettings.address}
                                </p>
                            </div>

                            {/* Office Hours */}
                            <div>
                                <h4 className="text-white font-medium text-lg mb-1">Office Hours</h4>
                                <p className="text-gray-400 font-light tracking-wide whitespace-pre-wrap">{contactSettings.officeHours}</p>
                            </div>
                        </div>

                        {/* Social Icons */}
                        <div className="flex items-center gap-5 pt-4">
                            {socials.linkedinUrl !== '#' && (
                                <a href={socials.linkedinUrl} className="text-gray-400 hover:text-white transition-colors duration-300">
                                    <Linkedin size={22} />
                                </a>
                            )}
                            {socials.twitterUrl !== '#' && (
                                <a href={socials.twitterUrl} className="text-gray-400 hover:text-white transition-colors duration-300">
                                    <XIcon size={22} />
                                </a>
                            )}
                            {socials.instagramUrl !== '#' && (
                                <a href={socials.instagramUrl} className="text-gray-400 hover:text-white transition-colors duration-300">
                                    <Instagram size={22} />
                                </a>
                            )}
                            {socials.githubUrl !== '#' && (
                                <a href={socials.githubUrl} className="text-gray-400 hover:text-white transition-colors duration-300">
                                    <Github size={22} />
                                </a>
                            )}
                        </div>
                    </motion.div>

                    {/* ─── Right Column (Form Card) ─── */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                        className="relative"
                    >
                        {/* Gradient Border Wrapper */}
                        <div className="rounded-[2rem] p-[2px] bg-gradient-to-br from-accent-cyan via-dark-800 to-accent-purple shadow-2xl">
                            {/* Inner Form Container */}
                            <div className="bg-dark-900/90 backdrop-blur-xl rounded-[calc(2rem-2px)] p-8 sm:p-10">

                                <div className="mb-8">
                                    <h3 className="font-display text-3xl font-semibold text-white mb-2">
                                        Send Us a Message
                                    </h3>
                                    <p className="text-gray-400 text-sm">
                                        {contactSettings.subheading}
                                    </p>
                                </div>

                                {/* Status Alerts */}
                                <AnimatePresence>
                                    {status === 'success' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 px-4 py-3 rounded-xl border border-green-400/20 mb-6"
                                        >
                                            <CheckCircle size={16} /> Message sent! We'll be in touch soon.
                                        </motion.div>
                                    )}
                                    {status === 'error' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 px-4 py-3 rounded-xl border border-red-400/20 mb-6"
                                        >
                                            <AlertCircle size={16} /> Something went wrong. Please try again.
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Full Name */}
                                    <div>
                                        <label className="text-gray-300 text-sm mb-2 block font-medium">Full Name</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <User size={18} className="text-gray-500" />
                                            </div>
                                            <input
                                                type="text"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Jane Doe"
                                                className="w-full bg-dark-800 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all placeholder-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {/* Email Address */}
                                    <div>
                                        <label className="text-gray-300 text-sm mb-2 block font-medium">Email Address</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Mail size={18} className="text-gray-500" />
                                            </div>
                                            <input
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="jane.doe@email.com"
                                                className="w-full bg-dark-800 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all placeholder-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {/* Subject */}
                                    <div>
                                        <label className="text-gray-300 text-sm mb-2 block font-medium">Subject</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <FileText size={18} className="text-gray-500" />
                                            </div>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={form.subject}
                                                onChange={handleChange}
                                                required
                                                placeholder="Project Inquiry"
                                                className="w-full bg-dark-800 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all placeholder-gray-600"
                                            />
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className="text-gray-300 text-sm mb-2 block font-medium">Message</label>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            required
                                            rows={4}
                                            placeholder="Your message here..."
                                            className="w-full bg-dark-800 border border-white/5 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all placeholder-gray-600 resize-none"
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <motion.button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-semibold py-4 rounded-xl shadow-lg shadow-accent-purple/20 transition-all duration-300 disabled:opacity-70 mt-4"
                                    >
                                        {status === 'loading' ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Sending...
                                            </span>
                                        ) : (
                                            <span className="text-base tracking-wide">Send Message</span>
                                        )}
                                    </motion.button>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
