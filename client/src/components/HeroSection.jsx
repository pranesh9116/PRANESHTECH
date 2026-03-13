import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import api from '../utils/api';
import { ArrowRight, ChevronDown, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const codeSnippet = `const agency = () => {
  return <div>Digital...</div>
}

function buildApp(techStack) {
  import App from 'next'
  import { useTech } from 'nextdep'

  return (
    <App>
      <TailwindCSS />
      <MongoDB />
    </App>
  )
}

function cooldApp() {
  return 0;
  return key;
}`;

export default function HeroSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    
    const [content, setContent] = useState({
        heroTitle: 'Crafting\nDigital\nExperiences',
        heroSubtitle: 'Pranesh Tech builds scalable, high-performance web applications with cutting-edge technologies.'
    });

    useEffect(() => {
        api.get('/system/settings')
            .then(({ data }) => {
                if(data?.data?.siteContent) {
                    setContent({
                        heroTitle: data.data.siteContent.heroTitle.replace(/ /g, '\n'), // Just splitting arbitrarily for stylized UI
                        heroSubtitle: data.data.siteContent.heroSubtitle
                    });
                }
            })
            .catch(()=>console.log("No config"));
    }, []);

    return (
        <section
            ref={ref}
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient"
        >
            {/* Animated grid background */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `linear-gradient(rgba(91,110,245,0.3) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(91,110,245,0.3) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Glow orbs */}
            <div className="glow-dot w-96 h-96 bg-primary-600/20 -top-32 -left-32" />
            <div className="glow-dot w-96 h-96 bg-accent-pink/15 top-1/4 right-0" />
            <div className="glow-dot w-64 h-64 bg-accent-cyan/10 bottom-0 left-1/4" />

            {/* Floating particles */}
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-primary-400/60"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.3, 1, 0.3],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 3,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                    }}
                />
            ))}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-sm font-medium mb-6"
                        >
                            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse-slow" />
                            Available for New Projects
                        </motion.div>

                        {/* Headline */}
                        <h1 className="font-display font-bold text-5xl md:text-6xl xl:text-7xl leading-[1.1] mb-6 whitespace-pre-line text-white">
                            {content.heroTitle}
                        </h1>

                        <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
                            {content.heroSubtitle}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 mb-12">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <a
                                    href="#proposal"
                                    className="btn-primary inline-flex items-center gap-2 text-base px-7 py-3.5 shadow-glow-primary"
                                >
                                    Start Your Project
                                    <ArrowRight size={18} />
                                </a>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link to="/services" className="btn-outline text-base px-7 py-3.5">
                                    Our Services
                                </Link>
                            </motion.div>
                        </div>

                        {/* Code Snippet (bottom left) */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.6 }}
                            className="glass-card p-4 rounded-xl border border-white/10 max-w-xs hidden md:block"
                        >
                            <div className="flex items-center gap-1.5 mb-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                                <span className="ml-2 text-gray-500 text-xs font-mono">index.jsx</span>
                            </div>
                            <pre className="text-xs font-mono text-green-400 leading-relaxed overflow-hidden">
                                <span className="text-primary-400">function</span>{' '}
                                <span className="text-yellow-300">buildApp</span>
                                <span className="text-white">(techStack) {'{'}</span>
                                {'\n'}
                                {'  '}
                                <span className="text-primary-400">return</span>{' '}
                                <span className="text-gray-400">...</span>
                                {'\n'}
                                <span className="text-white">{'}'}</span>
                            </pre>
                        </motion.div>
                    </motion.div>

                    {/* Right – floating code/laptop visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                        className="relative hidden lg:flex justify-center items-center"
                    >
                        {/* Main code display */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="relative"
                        >
                            {/* Laptop mockup */}
                            <div className="w-[420px] h-[280px] rounded-2xl bg-dark-600 border border-white/10 shadow-card overflow-hidden">
                                <div className="bg-dark-700 px-4 py-2.5 flex items-center gap-1.5 border-b border-white/5">
                                    <div className="w-3 h-3 rounded-full bg-red-400/70" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                                    <div className="w-3 h-3 rounded-full bg-green-400/70" />
                                    <span className="ml-3 text-gray-500 text-xs font-mono">next.js</span>
                                </div>
                                <div className="p-4 font-mono text-xs leading-relaxed">
                                    <pre className="text-gray-300">
                                        <span className="text-primary-400">const</span>{' '}
                                        <span className="text-yellow-300">agency</span>{' '}
                                        <span className="text-white">= () =&gt; {'{'}</span>
                                        {'\n'}
                                        {'  '}
                                        <span className="text-primary-400">return</span>{' '}
                                        <span className="text-accent-pink">{'<div>'}</span>
                                        <span className="text-gray-400">Digital...</span>
                                        <span className="text-accent-pink">{'</div>'}</span>
                                        {'\n'}
                                        <span className="text-white">{'}'}</span>
                                        {'\n\n'}
                                        <span className="text-primary-400">function</span>{' '}
                                        <span className="text-yellow-300">buildApp</span>
                                        <span className="text-white">(techStack) {'{'}</span>
                                        {'\n'}
                                        {'  '}
                                        <span className="text-primary-400">import</span>{' '}
                                        <span className="text-green-400">App</span>{' '}
                                        <span className="text-primary-400">from</span>{' '}
                                        <span className="text-orange-400">'next'</span>
                                        {'\n'}
                                        {'  '}
                                        <span className="text-primary-400">import</span>{' '}
                                        <span className="text-green-400">{'{ Titanor Tian }'}</span>
                                        {'\n'}
                                        {'  '}
                                        <span className="text-primary-400">return</span>{' '}
                                        <span className="text-gray-500">(</span>
                                        {'\n'}
                                        {'    '}
                                        <span className="text-accent-pink">{'<div'}</span>
                                        <span className="text-yellow-300">{' defaultVal'}</span>
                                        <span className="text-accent-pink">{'>'}</span>
                                        {'\n'}
                                        {'    '}
                                        <span className="text-accent-pink">{'</div>'}</span>
                                        {'\n'}
                                        {'  '}
                                        <span className="text-gray-500">)</span>
                                        {'\n'}
                                        <span className="text-white">{'}'}</span>
                                    </pre>
                                </div>
                            </div>

                            {/* Floating badges */}
                            <motion.div
                                animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                                className="absolute -top-8 -right-8 glass-card px-4 py-2 rounded-xl border border-primary-500/30 shadow-glow-primary flex items-center gap-2"
                            >
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-xs font-mono text-green-400">Live Deploy</span>
                            </motion.div>

                            <motion.div
                                animate={{ x: [0, -8, 0], y: [0, 8, 0] }}
                                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                                className="absolute -bottom-6 -left-10 glass-card px-4 py-2 rounded-xl border border-accent-pink/30 flex items-center gap-2"
                            >
                                <span className="text-accent-pink text-xs font-semibold">⚡ 99% Performance</span>
                            </motion.div>

                            {/* Tech stack pills */}
                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                                className="absolute -right-16 top-1/3 flex flex-col gap-2"
                            >
                                {['React', 'Node.js', 'MongoDB'].map((tech, i) => (
                                    <div
                                        key={tech}
                                        className="glass-card px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-primary-300"
                                    >
                                        {tech}
                                    </div>
                                ))}
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <ChevronDown size={20} className="text-primary-400" />
                </motion.div>
            </motion.div>
        </section>
    );
}
