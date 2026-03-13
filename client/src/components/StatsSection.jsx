import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Globe, Layers, ThumbsUp } from 'lucide-react';
import api from '../utils/api';

const stats = [
    {
        title: 'Projects Completed',
        value: '150+',
        subtitle: 'Successful Projects',
        icon: Code2,
        glowColor: 'rgba(56, 189, 248, 0.6)', // cyan/sky
        textColor: '#38bdf8', // text-sky-400
    },
    {
        title: 'Happy Clients',
        value: '50+',
        subtitle: 'Worldwide Clients Served',
        icon: Globe,
        glowColor: 'rgba(192, 132, 252, 0.6)', // purple 
        textColor: '#c084fc', // text-purple-400
    },
    {
        title: 'Years Experience',
        value: '5+',
        subtitle: 'Industry Expertise (MERN)',
        icon: Layers,
        glowColor: 'rgba(244, 114, 182, 0.6)', // pink
        textColor: '#f472b6', // text-pink-400
    },
    {
        title: 'Client Satisfaction',
        value: '99%',
        subtitle: 'Robust Solutions Delivered',
        icon: ThumbsUp,
        glowColor: 'rgba(129, 140, 248, 0.6)', // indigo
        textColor: '#818cf8', // text-indigo-400
    }
];

function StatCard({ stat, index }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-40px' });
    const Icon = stat.icon;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
            style={{
                boxShadow: `0 20px 50px -10px ${stat.glowColor}`,
                borderBottom: `4px solid ${stat.textColor}`,
                position: 'relative',
            }}
            className="bg-[#ececf3] rounded-3xl p-8 flex flex-col items-center justify-center text-center transform hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden"
        >
            {/* Top Icon inside a dark circle */}
            <div className="w-16 h-16 rounded-full bg-[#1b1c2b] border border-white/10 flex items-center justify-center mb-6 shadow-inner relative z-10">
                <Icon size={26} style={{ color: stat.textColor }} />
            </div>

            {/* Title */}
            <h3 className="text-gray-900 font-bold text-lg mb-4 tracking-tight relative z-10 w-full whitespace-nowrap">
                {stat.title}
            </h3>

            {/* Giant Number */}
            <div
                className="text-6xl md:text-7xl font-display font-bold mb-3 relative z-10"
                style={{
                    color: stat.textColor,
                    WebkitTextStroke: '1px rgba(255,255,255,0.8)',
                    filter: `drop-shadow(0px 0px 10px ${stat.glowColor})`
                }}
            >
                {stat.value}
            </div>

            {/* Subtitle */}
            <p className="text-gray-600 text-sm font-medium leading-snug max-w-[140px] relative z-10">
                {stat.subtitle}
            </p>

            {/* Subtle inner lighting */}
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/70 to-transparent pointer-events-none" />
        </motion.div>
    );
}

export default function StatsSection() {
    const ICON_MAP = [Code2, Globe, Layers, ThumbsUp];
    const COLOR_MAP = [
        { glow: 'rgba(56,189,248,0.6)', text: '#38bdf8' },
        { glow: 'rgba(192,132,252,0.6)', text: '#c084fc' },
        { glow: 'rgba(244,114,182,0.6)', text: '#f472b6' },
        { glow: 'rgba(129,140,248,0.6)', text: '#818cf8' },
    ];

    const [statsData, setStatsData] = useState(stats);

    useEffect(() => {
        api.get('/system/settings')
            .then(({ data }) => {
                if (data?.data?.siteStats?.length) {
                    setStatsData(data.data.siteStats.map((s, i) => ({
                        ...s,
                        icon: ICON_MAP[i % ICON_MAP.length],
                        glowColor: COLOR_MAP[i % COLOR_MAP.length].glow,
                        textColor: COLOR_MAP[i % COLOR_MAP.length].text,
                    })));
                }
            })
            .catch(() => {});
    }, []);

    return (
        <section className="py-24 bg-dark-900 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">



                {/* ─── Cards Grid ─── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 relative mb-20">
                    {statsData.map((stat, i) => (
                        <StatCard key={stat.title} stat={stat} index={i} />
                    ))}
                </div>

                {/* ─── Bottom Text ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                        Turning bold ideas into <strong className="text-white font-semibold">scalable, high-performance digital experiences.</strong>
                    </p>
                </motion.div>

            </div>

            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary-900/15 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-purple/10 rounded-full blur-[100px] pointer-events-none" />
        </section>
    );
}
