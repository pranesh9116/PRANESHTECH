import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import api from '../utils/api';

const DEFAULT_TESTIMONIALS = [
    { _id: '1', name: 'Sarah Johnson', role: 'CEO, TechStart Inc.', avatar: 'SJ', rating: 5, text: 'Pranesh Tech transformed our digital presence completely. The React app they built is blazing fast and our conversion rate jumped by 40%.', color: '#5b6ef5' },
    { _id: '2', name: 'Marcus Chen', role: 'CTO, FinFlow', avatar: 'MC', rating: 5, text: 'The MERN stack application they delivered exceeded every expectation. The code quality is exceptional, API performance is stellar.', color: '#e040fb' },
    { _id: '3', name: 'Priya Mehta', role: 'Founder, EduPulse', avatar: 'PM', rating: 5, text: 'Delivered a complete LMS in just 8 weeks. The MongoDB database design is flawless, React frontend is buttery smooth.', color: '#00e5ff' },
    { _id: '4', name: 'David Williams', role: 'Product Manager, HealthBridge', avatar: 'DW', rating: 5, text: 'Our healthcare portal handles 10,000+ concurrent users. The Node.js backend architecture is brilliant.', color: '#7c3aed' },
];

export default function TestimonialsSection() {
    const [current, setCurrent] = useState(0);
    const [testimonials, setTestimonials] = useState(DEFAULT_TESTIMONIALS);
    const titleRef = useRef(null);
    const inView = useInView(titleRef, { once: true });

    useEffect(() => {
        api.get('/site/testimonials')
            .then(({ data }) => { if (data?.data?.length) setTestimonials(data.data); })
            .catch(() => { });
    }, []);

    const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
    const next = () => setCurrent(c => (c + 1) % testimonials.length);
    const t = testimonials[current] || testimonials[0];
    if (!t) return null;

    return (
        <section id="testimonials" className="py-24 bg-dark-800/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div ref={titleRef} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ position: 'relative' }} className="text-center mb-16">
                    <span className="text-sm font-semibold text-accent-purple uppercase tracking-widest mb-3 block">Client Reviews</span>
                    <h2 className="section-title mb-4">What Clients <span className="text-gradient">Say About Us</span></h2>
                </motion.div>
                <div className="max-w-4xl mx-auto relative">
                    <AnimatePresence mode="wait">
                        <motion.div key={t._id || current} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }} className="glass-card p-10 rounded-3xl border border-white/10 relative">
                            <Quote size={48} className="absolute top-8 right-8 opacity-10" style={{ color: t.color }} />
                            <div className="flex gap-1 mb-6">{[...Array(t.rating || 5)].map((_, i) => <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />)}</div>
                            <p className="text-white text-xl leading-relaxed mb-8 font-light">"{t.text}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-white font-display text-lg" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}>
                                    {t.avatar || t.name?.[0]}
                                </div>
                                <div>
                                    <div className="font-semibold text-white text-lg">{t.name}</div>
                                    <div className="text-gray-400 text-sm">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={prev} className="w-12 h-12 rounded-full glass-card border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary-500/50 transition-all duration-300"><ChevronLeft size={20} /></motion.button>
                        <div className="flex gap-2">{testimonials.map((_, i) => <button key={i} onClick={() => setCurrent(i)} className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-primary-500' : 'w-2 bg-white/20'}`} />)}</div>
                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={next} className="w-12 h-12 rounded-full glass-card border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary-500/50 transition-all duration-300"><ChevronRight size={20} /></motion.button>
                    </div>
                </div>
            </div>
        </section>
    );
}
