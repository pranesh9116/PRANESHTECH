import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Code2, Layers, Sparkles, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
    {
        icon: Zap,
        title: 'Blazing Fast Performance',
        desc: 'Stitch is built on a distributed edge infrastructure that serves requests in under 50ms globally. No more waiting for builds or slow deploys.',
        highlights: ['Sub-50ms response times', 'Auto-scaling infrastructure', 'Zero cold starts on functions'],
        color: '#6c63ff',
    },
    {
        icon: Shield,
        title: 'Enterprise-Grade Security',
        desc: 'Security is not an afterthought. Every project is protected with end-to-end encryption, SOC 2 Type II compliance, and 24/7 threat monitoring.',
        highlights: ['E2E Encryption', 'SOC 2 Certified', 'Role-based access control'],
        color: '#e040fb',
    },
    {
        icon: Globe,
        title: 'Global Collaboration',
        desc: 'Real-time multiplayer editing, live presence indicators, threaded comments, and instant notifications keep every team member in sync.',
        highlights: ['Real-time multiplayer', 'Threaded comments', 'Live presence'],
        color: '#00e5ff',
    },
    {
        icon: Code2,
        title: 'Powerful API & Integrations',
        desc: 'Connect Stitch to your entire toolchain. Our REST & GraphQL APIs, plus 200+ integrations, mean Stitch works how you already work.',
        highlights: ['REST & GraphQL APIs', '200+ integrations', 'Webhook support'],
        color: '#6c63ff',
    },
    {
        icon: Layers,
        title: 'Modular Components',
        desc: 'Build on top of Stitch\'s battle-tested UI component library. Mix and match blocks to create unique experiences without starting from scratch.',
        highlights: ['150+ UI components', 'Figma kit included', 'Fully accessible'],
        color: '#e040fb',
    },
    {
        icon: Sparkles,
        title: 'AI-Assisted Workflows',
        desc: 'Let Stitch\'s built-in AI handle routine tasks. Generate content, summarise threads, auto-tag tasks, and get smart suggestions — right from your dashboard.',
        highlights: ['Content generation', 'Smart tagging', 'Workflow automation'],
        color: '#00e5ff',
    },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

export default function FeaturesPage() {
    return (
        <>
            <section style={{ paddingTop: '7rem', paddingBottom: '4rem' }}>
                <div className="s-container">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-20"
                    >
                        <div className="s-badge mb-4 mx-auto" style={{ width: 'fit-content' }}>
                            <Sparkles size={12} /> Features
                        </div>
                        <h1 className="s-display font-bold text-5xl text-white mb-5">
                            Built for the way<br />
                            <span className="s-gradient-text">teams actually work</span>
                        </h1>
                        <p className="text-lg max-w-xl mx-auto" style={{ color: '#7a7a9a' }}>
                            Every feature is crafted to reduce friction and let your team focus on what matters most — shipping great work.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={container} initial="hidden" animate="show"
                        className="flex flex-col gap-16"
                    >
                        {features.map(({ icon: Icon, title, desc, highlights, color }, idx) => (
                            <motion.div
                                key={title} variants={item}
                                className={`flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}
                            >
                                {/* Visual */}
                                <div className="flex-1">
                                    <div
                                        className="rounded-2xl p-10 flex items-center justify-center"
                                        style={{
                                            background: `radial-gradient(circle at 50% 50%, ${color}18 0%, rgba(19,19,31,0.8) 70%)`,
                                            border: `1px solid ${color}30`,
                                            minHeight: 240,
                                        }}
                                    >
                                        <Icon size={80} style={{ color, opacity: 0.7 }} strokeWidth={1} />
                                    </div>
                                </div>

                                {/* Text */}
                                <div className="flex-1">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                                        style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                                    >
                                        <Icon size={22} style={{ color }} />
                                    </div>
                                    <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
                                    <p className="text-base leading-relaxed mb-6" style={{ color: '#7a7a9a' }}>{desc}</p>
                                    <ul className="space-y-3">
                                        {highlights.map((h) => (
                                            <li key={h} className="flex items-center gap-3 text-sm" style={{ color: '#c0c0d0' }}>
                                                <Check size={16} style={{ color }} />
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section>
                <div className="s-container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ duration: 0.7 }}
                        className="rounded-2xl p-12 md:p-16 text-center relative overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(224,64,251,0.1) 100%)',
                            border: '1px solid rgba(108,99,255,0.25)',
                        }}
                    >
                        <h2 className="s-display font-bold text-4xl text-white mb-4">
                            Ready to experience Stitch?
                        </h2>
                        <p className="mb-8" style={{ color: '#7a7a9a' }}>Start your free trial today. No credit card required.</p>
                        <Link to="/stitch/contact" className="s-btn-primary text-base px-10 py-4">
                            Get Started Free <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
