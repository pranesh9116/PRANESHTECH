import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Globe, Code2, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
    { icon: Zap, title: 'Blazing Fast', desc: 'Optimised for performance out of the box. Zero configuration needed.' },
    { icon: Shield, title: 'Secure by Default', desc: 'End-to-end encryption and enterprise-grade security for every project.' },
    { icon: Globe, title: 'Global CDN', desc: 'Deploy to 100+ edge locations instantly for ultra-low latency worldwide.' },
    { icon: Code2, title: 'Developer First', desc: 'Intuitive APIs, great DX, and extensive documentation to ship faster.' },
    { icon: Layers, title: 'Modular Architecture', desc: 'Pick only what you need. Every module is independently scalable.' },
    { icon: Sparkles, title: 'AI Powered', desc: 'Built-in AI tools to automate workflows and boost productivity.' },
];

const stats = [
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '140+', label: 'Countries Served' },
    { value: '500K+', label: 'Active Projects' },
    { value: '< 50ms', label: 'Avg Latency' },
];

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};
const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function StitchHomePage() {
    return (
        <>
            {/* ── Hero ──────────────────────────────── */}
            <section className="relative min-h-screen flex items-center overflow-hidden" style={{ paddingTop: '5rem' }}>
                {/* Background glows */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full"
                        style={{ background: 'radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)' }} />
                    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full"
                        style={{ background: 'radial-gradient(circle, rgba(224,64,251,0.08) 0%, transparent 70%)' }} />
                </div>

                {/* Grid overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-30"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(108,99,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.05) 1px, transparent 1px)',
                        backgroundSize: '48px 48px',
                    }}
                />

                <div className="s-container relative z-10 py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="s-badge mb-8 mx-auto"
                            style={{ width: 'fit-content' }}
                        >
                            <Sparkles size={12} />
                            Introducing Stitch v2.0
                        </motion.div>

                        <h1 className="s-display font-bold text-white leading-tight mb-6"
                            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}>
                            Build{' '}
                            <span className="s-gradient-text">Something Beautiful</span>
                            <br />Together
                        </h1>

                        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
                            style={{ color: '#7a7a9a' }}>
                            Stitch brings your team, your tools, and your ideas into one seamless workspace.
                            Ship faster, collaborate smarter, scale effortlessly.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/stitch/contact" className="s-btn-primary text-base px-8 py-3.5">
                                Start Free Trial <ArrowRight size={18} />
                            </Link>
                            <Link to="/stitch/features" className="s-btn-outline text-base px-8 py-3.5">
                                See Features
                            </Link>
                        </div>

                        {/* Trust badge */}
                        <p className="mt-8 text-sm" style={{ color: '#7a7a9a' }}>
                            No credit card required · Free forever plan · Cancel anytime
                        </p>
                    </motion.div>

                    {/* Hero Visual */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
                        className="mt-20 max-w-4xl mx-auto"
                    >
                        <div className="rounded-2xl overflow-hidden"
                            style={{
                                border: '1px solid rgba(108,99,255,0.25)',
                                background: 'rgba(19,19,31,0.8)',
                                backdropFilter: 'blur(20px)',
                                boxShadow: '0 40px 120px rgba(108,99,255,0.15), 0 0 0 1px rgba(108,99,255,0.1)',
                            }}
                        >
                            {/* Fake browser chrome */}
                            <div className="flex items-center gap-2 px-5 py-4"
                                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(10,10,16,0.8)' }}>
                                <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f56' }} />
                                <div className="w-3 h-3 rounded-full" style={{ background: '#ffbd2e' }} />
                                <div className="w-3 h-3 rounded-full" style={{ background: '#27c93f' }} />
                                <div className="mx-auto flex-1 max-w-sm mx-4 py-1 px-4 rounded-lg text-xs"
                                    style={{ background: 'rgba(255,255,255,0.04)', color: '#7a7a9a', border: '1px solid rgba(255,255,255,0.06)' }}>
                                    app.stitch.io/dashboard
                                </div>
                            </div>
                            {/* Content area */}
                            <div className="p-8" style={{ minHeight: 280 }}>
                                <div className="grid grid-cols-3 gap-4 mb-4">
                                    {[
                                        { label: 'Active Projects', val: '24', color: '#6c63ff' },
                                        { label: 'Team Members', val: '12', color: '#e040fb' },
                                        { label: 'Tasks Done', val: '87%', color: '#00e5ff' },
                                    ].map(({ label, val, color }) => (
                                        <div key={label} className="s-card p-4 flex flex-col gap-1 text-center">
                                            <span className="text-2xl font-bold" style={{ color }}>{val}</span>
                                            <span className="text-xs" style={{ color: '#7a7a9a' }}>{label}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="s-card p-4 flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        style={{ background: 'rgba(108,99,255,0.15)' }}>
                                        <Layers size={18} style={{ color: '#6c63ff' }} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-white">Design System v3</p>
                                        <div className="mt-2 rounded-full overflow-hidden" style={{ height: 4, background: 'rgba(255,255,255,0.06)' }}>
                                            <div className="h-full rounded-full"
                                                style={{ width: '70%', background: 'linear-gradient(90deg,#6c63ff,#e040fb)' }} />
                                        </div>
                                    </div>
                                    <span className="text-xs font-medium" style={{ color: '#6c63ff' }}>70%</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Stats ─────────────────────────────── */}
            <section style={{ padding: '4rem 0', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <div className="s-container">
                    <motion.div
                        variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-8"
                    >
                        {stats.map(({ value, label }) => (
                            <motion.div key={label} variants={item} className="text-center">
                                <p className="s-display font-bold text-3xl md:text-4xl s-gradient-text mb-1">{value}</p>
                                <p className="text-sm" style={{ color: '#7a7a9a' }}>{label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ── Features ──────────────────────────── */}
            <section>
                <div className="s-container">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <div className="s-badge mb-4 mx-auto" style={{ width: 'fit-content' }}>Why Stitch</div>
                        <h2 className="s-display font-bold text-4xl md:text-5xl text-white mb-4">
                            Everything you need,<br />
                            <span className="s-gradient-text">nothing you don't</span>
                        </h2>
                        <p className="text-lg max-w-xl mx-auto" style={{ color: '#7a7a9a' }}>
                            Purpose-built tools that integrate seamlessly into how your team already works.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {features.map(({ icon: Icon, title, desc }) => (
                            <motion.div key={title} variants={item}>
                                <div className="s-card p-6 h-full">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                                        style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)' }}>
                                        <Icon size={22} style={{ color: '#6c63ff' }} />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                                    <p className="text-sm leading-relaxed" style={{ color: '#7a7a9a' }}>{desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ── CTA ───────────────────────────────── */}
            <section>
                <div className="s-container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ duration: 0.7 }}
                        className="rounded-2xl p-12 md:p-16 text-center relative overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(224,64,251,0.1) 50%, rgba(0,229,255,0.08) 100%)',
                            border: '1px solid rgba(108,99,255,0.25)',
                        }}
                    >
                        <div className="absolute inset-0 pointer-events-none"
                            style={{ background: 'radial-gradient(circle at 50% -20%, rgba(108,99,255,0.2) 0%, transparent 60%)' }} />
                        <div className="relative z-10">
                            <h2 className="s-display font-bold text-4xl md:text-5xl text-white mb-4">
                                Ready to get started?
                            </h2>
                            <p className="text-lg mb-8 max-w-lg mx-auto" style={{ color: '#7a7a9a' }}>
                                Join thousands of teams already shipping with Stitch. Start free, scale when ready.
                            </p>
                            <Link to="/stitch/contact" className="s-btn-primary text-base px-10 py-4">
                                Start Building for Free <ArrowRight size={18} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
