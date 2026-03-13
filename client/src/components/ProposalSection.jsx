import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, FileText, User, Mail, DollarSign, Calendar } from 'lucide-react';
import axios from 'axios';

export default function ProposalSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });

    const [form, setForm] = useState({ name: '', email: '', budget: '', timeline: '', description: '' });
    const [status, setStatus] = useState(null);
    const [sectionText, setSectionText] = useState({
        heading: 'Request a Project Proposal',
        subheading: "Tell us about your next big idea. We'll get back to you with a comprehensive plan and estimate.",
        badgeText: 'Get An Estimate',
    });

    useEffect(() => {
        axios.get('/api/system/settings')
            .then(({ data }) => {
                if (data?.data?.proposalSection) {
                    setSectionText(prev => ({ ...prev, ...data.data.proposalSection }));
                }
            })
            .catch(() => {});
    }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await axios.post('/api/contact', {
                name: form.name,
                email: form.email,
                subject: 'New Project Proposal',
                message: `Budget: ${form.budget}\nTimeline: ${form.timeline}\nDescription: ${form.description}`,
                budget: form.budget,
                timeline: form.timeline,
                type: 'proposal',
            });
            setStatus('success');
            setForm({ name: '', email: '', budget: '', timeline: '', description: '' });
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="proposal" className="py-24 bg-dark-800 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.1) 0%, transparent 70%)',
                }}
            />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    style={{ position: 'relative' }}
                    className="text-center mb-12"
                >
                    <span className="text-sm font-semibold text-accent-cyan uppercase tracking-widest mb-3 block">
                        {sectionText.badgeText}
                    </span>
                    <h2 className="section-title mb-4">
                        {sectionText.heading.includes('Proposal') ? (
                            <>Request a <span className="text-gradient">Project Proposal</span></>
                        ) : sectionText.heading}
                    </h2>
                    <p className="text-gray-400 text-lg">
                        {sectionText.subheading}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="bg-dark-900 rounded-[2rem] border border-white/10 p-8 sm:p-12 shadow-2xl relative"
                >
                    {/* Status Alerts */}
                    <AnimatePresence>
                        {status === 'success' && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 px-4 py-3 rounded-xl border border-green-400/20 mb-8"
                            >
                                <CheckCircle size={16} /> Proposal request sent successfully! We'll review it and contact you shortly.
                            </motion.div>
                        )}
                        {status === 'error' && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 px-4 py-3 rounded-xl border border-red-400/20 mb-8"
                            >
                                <AlertCircle size={16} /> Failed to send request. Please try again.
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Input: Name */}
                            <div>
                                <label className="text-gray-300 text-sm mb-2 block font-medium">Your Name</label>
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
                                        placeholder="John Doe"
                                        className="w-full bg-dark-800 border border-white/5 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all placeholder-gray-600"
                                    />
                                </div>
                            </div>

                            {/* Input: Email */}
                            <div>
                                <label className="text-gray-300 text-sm mb-2 block font-medium">Work Email</label>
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
                                        placeholder="john@company.com"
                                        className="w-full bg-dark-800 border border-white/5 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all placeholder-gray-600"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Input: Budget */}
                            <div>
                                <label className="text-gray-300 text-sm mb-2 block font-medium">Estimated Budget</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <DollarSign size={18} className="text-gray-500" />
                                    </div>
                                    <select
                                        name="budget"
                                        value={form.budget}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-dark-800 border border-white/5 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all appearance-none"
                                    >
                                        <option value="" disabled className="text-gray-600">Select budget range...</option>
                                        <option value="$1k - $5k">$1,000 - $5,000</option>
                                        <option value="$5k - $10k">$5,000 - $10,000</option>
                                        <option value="$10k - $25k">$10,000 - $25,000</option>
                                        <option value="$25k+">$25,000+</option>
                                    </select>
                                </div>
                            </div>

                            {/* Input: Timeline */}
                            <div>
                                <label className="text-gray-300 text-sm mb-2 block font-medium">Project Timeline</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Calendar size={18} className="text-gray-500" />
                                    </div>
                                    <select
                                        name="timeline"
                                        value={form.timeline}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-dark-800 border border-white/5 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all appearance-none"
                                    >
                                        <option value="" disabled className="text-gray-600">Expected timeline...</option>
                                        <option value="ASAP">As soon as possible</option>
                                        <option value="1-3 Months">1-3 Months</option>
                                        <option value="3-6 Months">3-6 Months</option>
                                        <option value="6+ Months">6+ Months / Ongoing</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Textarea: Description */}
                        <div>
                            <label className="text-gray-300 text-sm mb-2 block font-medium">Project Overview</label>
                            <div className="relative">
                                <div className="absolute top-4 left-4 pointer-events-none">
                                    <FileText size={18} className="text-gray-500" />
                                </div>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    placeholder="Describe your project goals, features, and requirements..."
                                    className="w-full bg-dark-800 border border-white/5 rounded-xl py-3.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-accent-cyan/50 focus:bg-dark-800/80 transition-all placeholder-gray-600 resize-none"
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4 text-center">
                            <motion.button
                                type="submit"
                                disabled={status === 'loading'}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-cyan text-white font-semibold rounded-xl inline-flex items-center justify-center gap-2 shadow-glow-primary transition-all disabled:opacity-70 disabled:cursor-not-allowed min-w-[200px]"
                            >
                                {status === 'loading' ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        Submit Proposal Request <Send size={18} />
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
