import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Phone, Check, AlertCircle, ArrowRight } from 'lucide-react';

const inputClass = {
    width: '100%',
    background: 'rgba(10,10,16,0.8)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '0.75rem',
    padding: '0.75rem 1rem',
    color: '#e8e8f0',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.25s',
};

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState(null);
    const [focused, setFocused] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        // Simulate a network call
        await new Promise((r) => setTimeout(r, 1200));
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    return (
        <section style={{ paddingTop: '7rem' }}>
            <div className="s-container max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="s-badge mb-4 mx-auto" style={{ width: 'fit-content' }}>
                        <Mail size={12} /> Contact
                    </div>
                    <h1 className="s-display font-bold text-5xl text-white mb-4">
                        Let's <span className="s-gradient-text">talk</span>
                    </h1>
                    <p className="text-lg max-w-lg mx-auto" style={{ color: '#7a7a9a' }}>
                        Have a question, idea, or partnership opportunity? Our team typically responds within a few hours.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-start">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="md:col-span-2 flex flex-col gap-5"
                    >
                        {[
                            { icon: Mail, label: 'Email', value: 'hello@stitch.io', color: '#6c63ff' },
                            { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000', color: '#e040fb' },
                            { icon: MessageSquare, label: 'Live Chat', value: 'Available Mon – Fri, 9AM – 6PM', color: '#00e5ff' },
                        ].map(({ icon: Icon, label, value, color }) => (
                            <div key={label} className="s-card p-5 flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                                    <Icon size={18} style={{ color }} />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#7a7a9a' }}>{label}</p>
                                    <p className="text-sm text-white">{value}</p>
                                </div>
                            </div>
                        ))}

                        <div className="rounded-2xl p-6 mt-2"
                            style={{ background: 'linear-gradient(135deg,rgba(108,99,255,0.08),rgba(224,64,251,0.06))', border: '1px solid rgba(108,99,255,0.2)' }}>
                            <h3 className="font-semibold text-white mb-2">Office</h3>
                            <p className="text-sm leading-relaxed" style={{ color: '#7a7a9a' }}>
                                Remote-first, worldwide.<br />
                                HQ: San Francisco, CA
                            </p>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="md:col-span-3"
                    >
                        <div className="rounded-2xl p-8"
                            style={{ background: 'rgba(19,19,31,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}>
                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center py-12 text-center"
                                    >
                                        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                                            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}>
                                            <Check size={28} style={{ color: '#22c55e' }} />
                                        </div>
                                        <h3 className="text-xl font-semibold text-white mb-2">Message sent!</h3>
                                        <p className="text-sm" style={{ color: '#7a7a9a' }}>We'll get back to you within a few hours.</p>
                                        <button
                                            onClick={() => setStatus(null)}
                                            className="s-btn-outline mt-6"
                                            style={{ fontSize: '0.85rem', padding: '0.6rem 1.25rem' }}
                                        >
                                            Send another
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                                        <h2 className="text-xl font-semibold text-white mb-6">Send us a message</h2>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {[
                                                { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                                                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
                                            ].map(({ name, label, type, placeholder }) => (
                                                <div key={name}>
                                                    <label className="block text-sm font-medium mb-2" style={{ color: '#7a7a9a' }}>{label}</label>
                                                    <input
                                                        type={type} name={name} required
                                                        value={form[name]} onChange={handleChange}
                                                        placeholder={placeholder}
                                                        style={{
                                                            ...inputClass,
                                                            borderColor: focused === name ? '#6c63ff' : 'rgba(255,255,255,0.08)',
                                                        }}
                                                        onFocus={() => setFocused(name)}
                                                        onBlur={() => setFocused(null)}
                                                    />
                                                </div>
                                            ))}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: '#7a7a9a' }}>Subject</label>
                                            <input
                                                name="subject" required
                                                value={form.subject} onChange={handleChange}
                                                placeholder="How can we help?"
                                                style={{
                                                    ...inputClass,
                                                    borderColor: focused === 'subject' ? '#6c63ff' : 'rgba(255,255,255,0.08)',
                                                }}
                                                onFocus={() => setFocused('subject')}
                                                onBlur={() => setFocused(null)}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: '#7a7a9a' }}>Message</label>
                                            <textarea
                                                name="message" required rows={5}
                                                value={form.message} onChange={handleChange}
                                                placeholder="Tell us more about your project or question..."
                                                style={{
                                                    ...inputClass,
                                                    borderColor: focused === 'message' ? '#6c63ff' : 'rgba(255,255,255,0.08)',
                                                    resize: 'none',
                                                }}
                                                onFocus={() => setFocused('message')}
                                                onBlur={() => setFocused(null)}
                                            />
                                        </div>

                                        <button
                                            type="submit" className="s-btn-primary w-full justify-center"
                                            disabled={status === 'loading'}
                                        >
                                            {status === 'loading' ? (
                                                <span className="flex items-center gap-2">
                                                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <circle cx="12" cy="12" r="10" strokeOpacity=".25" />
                                                        <path d="M12 2a10 10 0 0 1 10 10" />
                                                    </svg>
                                                    Sending...
                                                </span>
                                            ) : (
                                                <>Send Message <ArrowRight size={16} /></>
                                            )}
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
