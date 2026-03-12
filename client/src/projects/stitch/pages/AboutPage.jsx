import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Heart, Award, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const team = [
    { name: 'Aria Nakamura', role: 'Co-Founder & CEO', initials: 'AN', color: '#6c63ff' },
    { name: 'Luka Osei', role: 'Co-Founder & CTO', initials: 'LO', color: '#e040fb' },
    { name: 'Priya Sharma', role: 'Head of Design', initials: 'PS', color: '#00e5ff' },
    { name: 'Ben Torres', role: 'Head of Engineering', initials: 'BT', color: '#6c63ff' },
    { name: 'Maya Johansson', role: 'Head of Growth', initials: 'MJ', color: '#e040fb' },
    { name: 'Aiden Park', role: 'Lead Developer', initials: 'AP', color: '#00e5ff' },
];

const values = [
    { icon: Target, title: 'Mission-Driven', desc: 'We exist to eliminate collaboration friction and help teams ship their best work.' },
    { icon: Heart, title: 'People First', desc: 'Great teams build great products. We invest in the people who trust us every day.' },
    { icon: Users, title: 'Radically Open', desc: 'Transparency in roadmap, pricing, and communication. No surprises, ever.' },
    { icon: Award, title: 'Quality Obsessed', desc: 'Every detail matters. We hold ourselves to the highest standards of craft.' },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } } };

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section style={{ paddingTop: '7rem', paddingBottom: '5rem' }}>
                <div className="s-container">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <div className="s-badge mb-5 mx-auto" style={{ width: 'fit-content' }}>
                            <Sparkles size={12} /> About Us
                        </div>
                        <h1 className="s-display font-bold text-white mb-6"
                            style={{ fontSize: 'clamp(2.25rem,6vw,4rem)' }}>
                            We believe great work happens<br />
                            <span className="s-gradient-text">when teams are in sync</span>
                        </h1>
                        <p className="text-lg leading-relaxed" style={{ color: '#7a7a9a' }}>
                            Stitch was born out of frustration. Too many tools, too many context switches, 
                            too much time lost. We set out to build the one workspace that teams actually love using.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Values */}
            <section>
                <div className="s-container">
                    <motion.div
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                        viewport={{ once: true }} transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <h2 className="s-display font-bold text-3xl text-white">What we stand for</h2>
                    </motion.div>

                    <motion.div
                        variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        {values.map(({ icon: Icon, title, desc }) => (
                            <motion.div key={title} variants={item}>
                                <div className="s-card p-6 flex gap-5">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)' }}>
                                        <Icon size={22} style={{ color: '#6c63ff' }} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white mb-1">{title}</h3>
                                        <p className="text-sm leading-relaxed" style={{ color: '#7a7a9a' }}>{desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Timeline */}
            <section>
                <div className="s-container max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                        viewport={{ once: true }} transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <h2 className="s-display font-bold text-3xl text-white">Our journey</h2>
                    </motion.div>

                    <div className="relative flex flex-col gap-0">
                        {/* Line */}
                        <div className="absolute left-8 top-0 bottom-0 w-px"
                            style={{ background: 'linear-gradient(to bottom, transparent, rgba(108,99,255,0.4) 10%, rgba(108,99,255,0.4) 90%, transparent)' }} />

                        {[
                            { year: '2021', event: 'Founded in a coffee shop. Two engineers on a mission to fix team collaboration.' },
                            { year: '2022', event: 'Launched private beta. 500 teams signed up in the first week. We knew we were onto something.' },
                            { year: '2023', event: 'Raised Series A. Grew the team to 40 people across 12 countries. Launched the AI assistant.' },
                            { year: '2024', event: 'Hit 500K active projects. Opened European data center. Won "Best Collaboration Tool" at TechCrunch Disrupt.' },
                            { year: '2025', event: 'Now serving teams in 140+ countries. Building the future of async-first work.' },
                        ].map(({ year, event }, idx) => (
                            <motion.div
                                key={year}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="flex gap-6 pb-10 relative"
                            >
                                <div className="w-16 flex-shrink-0 flex items-start justify-center pt-1">
                                    <div className="w-4 h-4 rounded-full border-2 z-10"
                                        style={{ background: '#0a0a10', borderColor: '#6c63ff', boxShadow: '0 0 10px rgba(108,99,255,0.5)' }} />
                                </div>
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-widest block mb-1" style={{ color: '#6c63ff' }}>{year}</span>
                                    <p className="text-sm leading-relaxed" style={{ color: '#c0c0d0' }}>{event}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section>
                <div className="s-container">
                    <motion.div
                        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                        viewport={{ once: true }} transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <h2 className="s-display font-bold text-3xl text-white mb-3">The people behind Stitch</h2>
                        <p className="text-base" style={{ color: '#7a7a9a' }}>A diverse, fully remote team building in the open.</p>
                    </motion.div>

                    <motion.div
                        variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-3 gap-6"
                    >
                        {team.map(({ name, role, initials, color }) => (
                            <motion.div key={name} variants={item}>
                                <div className="s-card p-6 text-center">
                                    <div
                                        className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white mx-auto mb-4"
                                        style={{ background: `linear-gradient(135deg, ${color}40, ${color}20)`, border: `1px solid ${color}30` }}
                                    >
                                        {initials}
                                    </div>
                                    <h3 className="font-semibold text-white text-sm mb-0.5">{name}</h3>
                                    <p className="text-xs" style={{ color: '#7a7a9a' }}>{role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section>
                <div className="s-container text-center">
                    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ duration: 0.6 }}>
                        <h2 className="s-display font-bold text-3xl text-white mb-4">Come build with us</h2>
                        <p className="mb-8" style={{ color: '#7a7a9a' }}>We're always hiring exceptional people who care.</p>
                        <Link to="/stitch/contact" className="s-btn-primary px-8 py-3.5">
                            View Open Roles <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
