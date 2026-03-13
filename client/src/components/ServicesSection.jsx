import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, Code2, Smartphone, Search, Cloud, Palette, ArrowUpRight } from 'lucide-react';

const services = [
    {
        icon: Globe,
        title: 'Web Development',
        desc: 'Full-stack web applications built with React, Next.js, and Node.js for maximum performance.',
        color: 'from-primary-500 to-accent-purple',
        border: 'hover:border-primary-500/50',
        glow: 'hover:shadow-glow-primary',
    },
    {
        icon: Smartphone,
        title: 'Mobile Apps',
        desc: 'Cross-platform mobile applications using React Native that feel native on iOS and Android.',
        color: 'from-accent-pink to-primary-500',
        border: 'hover:border-accent-pink/50',
        glow: 'hover:shadow-glow-pink',
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        desc: 'Beautiful, intuitive designs that convert visitors into customers with data-driven UX.',
        color: 'from-accent-cyan to-primary-500',
        border: 'hover:border-accent-cyan/50',
        glow: 'hover:shadow-glow-cyan',
    },
    {
        icon: Search,
        title: 'SEO Optimization',
        desc: 'Rank higher in search engines with technical SEO, content strategy, and performance tuning.',
        color: 'from-accent-purple to-accent-pink',
        border: 'hover:border-accent-purple/50',
        glow: 'hover:shadow-glow-primary',
    },
    {
        icon: Cloud,
        title: 'Cloud Solutions',
        desc: 'Scalable cloud infrastructure on AWS, GCP, and Azure — from deployment to monitoring.',
        color: 'from-primary-400 to-accent-cyan',
        border: 'hover:border-primary-400/50',
        glow: 'hover:shadow-glow-cyan',
    },
    {
        icon: Code2,
        title: 'API Development',
        desc: 'Robust RESTful and GraphQL APIs that power your applications with speed and security.',
        color: 'from-accent-pink to-accent-purple',
        border: 'hover:border-accent-pink/50',
        glow: 'hover:shadow-glow-pink',
    },
];

function ServiceCard({ icon: Icon, title, desc, color, border, glow, index }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            style={{ position: 'relative' }}
            className={`glass-card p-6 rounded-2xl border border-white/10 group cursor-pointer ${border} ${glow} transition-all duration-300`}
        >
            <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
            >
                <Icon size={22} className="text-white" />
            </div>
            <h3 className="font-display font-semibold text-white text-lg mb-2 flex items-center gap-2">
                {title}
                <ArrowUpRight
                    size={16}
                    className="text-gray-500 opacity-0 group-hover:opacity-100 group-hover:text-primary-400 transition-all duration-300"
                />
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
        </motion.div>
    );
}

export default function ServicesSection() {
    const titleRef = useRef(null);
    const titleInView = useInView(titleRef, { once: true });

    return (
        <section id="services" className="py-24 bg-dark-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                    {services.map((service, i) => (
                        <ServiceCard key={service.title} {...service} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
