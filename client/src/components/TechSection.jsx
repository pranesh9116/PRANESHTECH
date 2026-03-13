import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const techs = [
    { name: 'React', color: '#61DAFB', letter: 'R' },
    { name: 'Node.js', color: '#8CC84B', letter: 'N' },
    { name: 'MongoDB', color: '#4DB33D', letter: 'M' },
    { name: 'Express', color: '#ffffff', letter: 'E' },
    { name: 'Next.js', color: '#ffffff', letter: 'Nx' },
    { name: 'Tailwind', color: '#38BDF8', letter: 'T' },
    { name: 'TypeScript', color: '#3178C6', letter: 'TS' },
    { name: 'GraphQL', color: '#E10098', letter: 'GQ' },
    { name: 'Docker', color: '#2496ED', letter: 'D' },
    { name: 'AWS', color: '#FF9900', letter: 'AW' },
    { name: 'Redis', color: '#DC382D', letter: 'Rd' },
    { name: 'PostgreSQL', color: '#336791', letter: 'PG' },
];

export default function TechSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    return (
        <section className="py-20 bg-dark-800/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    style={{ position: 'relative' }}
                    className="text-center mb-14"
                >
                    <span className="text-sm font-semibold text-accent-cyan uppercase tracking-widest mb-3 block">
                        Tech Stack
                    </span>
                </motion.div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 relative">
                    {techs.map((tech, i) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            whileHover={{ y: -8, scale: 1.05 }}
                            className="glass-card p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center gap-3 group cursor-pointer hover:border-white/20 transition-all duration-300"
                        >
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm font-mono"
                                style={{ backgroundColor: `${tech.color}20`, color: tech.color, border: `1px solid ${tech.color}40` }}
                            >
                                {tech.letter}
                            </div>
                            <span className="text-gray-400 text-xs font-medium group-hover:text-white transition-colors duration-200">
                                {tech.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
