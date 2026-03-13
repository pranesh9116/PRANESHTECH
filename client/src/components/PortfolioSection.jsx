import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import axios from 'axios';

const initialProjects = [
    {
        title: 'E-Commerce Platform',
        category: 'Full Stack',
        desc: 'A high-performance e-commerce solution with real-time inventory, AI recommendations, and seamless checkout.',
        tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        gradient: 'from-primary-500/20 to-accent-purple/20',
        accent: '#5b6ef5',
    },
    {
        title: 'SaaS Dashboard',
        category: 'Web App',
        desc: 'Analytics dashboard with real-time data visualization, team collaboration, and enterprise authentication.',
        tech: ['Next.js', 'GraphQL', 'PostgreSQL', 'Redis'],
        gradient: 'from-accent-pink/20 to-accent-purple/20',
        accent: '#e040fb',
    },
    {
        title: 'Healthcare Portal',
        category: 'Mobile + Web',
        desc: 'HIPAA-compliant telehealth platform with video consultations, appointment scheduling, and secure messaging.',
        tech: ['React Native', 'Express', 'MongoDB', 'WebRTC'],
        gradient: 'from-accent-cyan/20 to-primary-500/20',
        accent: '#00e5ff',
    },
    {
        title: 'FinTech Mobile App',
        category: 'Mobile',
        desc: 'Digital banking app with biometric authentication, instant transfers, investment tracking, and AI insights.',
        tech: ['React Native', 'Node.js', 'AWS', 'Plaid'],
        gradient: 'from-accent-purple/20 to-accent-pink/20',
        accent: '#7c3aed',
    },
    {
        title: 'Learning Management',
        category: 'EdTech',
        desc: 'Feature-rich LMS with video streaming, quizzes, certificates, and student progress analytics.',
        tech: ['React', 'Express', 'MongoDB', 'FFmpeg'],
        gradient: 'from-primary-400/20 to-accent-cyan/20',
        accent: '#7b92ff',
    },
    {
        title: 'Real Estate Platform',
        category: 'Web App',
        desc: 'Property listing platform with AR tours, mortgage calculator, and AI-powered property matching.',
        tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Mapbox'],
        gradient: 'from-accent-pink/20 to-primary-400/20',
        accent: '#e040fb',
    },
];

const categories = ['All', 'Full Stack', 'Web App', 'Mobile', 'Mobile + Web', 'EdTech'];

function ProjectCard({ project, index }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            style={{ position: 'relative' }}
            className={`flex flex-col glass-card rounded-2xl border border-white/10 overflow-hidden group hover:border-white/20 transition-all duration-300 hover:-translate-y-2`}
        >
            {/* Card Image / Color Block */}
            <div
                className={`h-44 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
            >
                <div className="absolute inset-0 flex items-center justify-center">
                    <span
                        className="font-display font-bold text-6xl opacity-10"
                        style={{ color: project.accent }}
                    >
                        {project.title[0]}
                    </span>
                </div>
                {/* Animated grid */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `linear-gradient(${project.accent}30 1px, transparent 1px), linear-gradient(90deg, ${project.accent}30 1px, transparent 1px)`,
                        backgroundSize: '30px 30px',
                    }}
                />

                <div className="absolute bottom-3 left-3">
                    <span
                        className="text-xs font-semibold px-2.5 py-1 rounded-full"
                        style={{ backgroundColor: `${project.accent}25`, color: project.accent, border: `1px solid ${project.accent}40` }}
                    >
                        {project.category}
                    </span>
                </div>
            </div>

            {/* Card Body */}
            <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-display font-semibold text-white text-lg mb-2 group-hover:text-gradient transition-all duration-300">
                    {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6 mt-1">
                    {project.tech.map((t) => (
                        <span
                            key={t}
                            className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-gray-400 border border-white/5 font-mono"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                {/* Card Footer Links */}
                <div className="pt-5 mt-auto border-t border-white/10 flex items-center justify-between">
                    {project.githubUrl ? (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors group">
                            <Github size={16} className="text-gray-500 group-hover:text-white transition-colors" />
                            Source Code
                        </a>
                    ) : <span className="text-gray-600 text-sm">Private Repo</span>}

                    {project.liveUrl ? (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-primary-400 transition-colors group border border-transparent hover:border-primary-500/30 px-3 py-1.5 rounded-lg -mr-3">
                            <ExternalLink size={14} className="group-hover:text-primary-400" /> Live Demo
                        </a>
                    ) : <span className="text-gray-600 text-sm px-3 py-1.5">Coming Soon</span>}
                </div>
            </div>
        </motion.div>
    );
}

export default function PortfolioSection() {
    const [active, setActive] = useState('All');
    const [projects, setProjects] = useState(initialProjects);
    const titleRef = useRef(null);
    const titleInView = useInView(titleRef, { once: true });

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const { data } = await axios.get('/api/projects');
                if (data.data && data.data.length > 0) {
                    setProjects(data.data);
                }
            } catch (error) {
                console.error('Error fetching projects:', error);
            }
        };
        fetchProjects();
    }, []);

    const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

    return (
        <section id="portfolio" className="py-24 bg-dark-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${active === cat
                                ? 'bg-btn-gradient text-white shadow-glow-primary'
                                : 'glass-card border border-white/10 text-gray-400 hover:text-white hover:border-primary-500/30'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                    {filtered.map((project, i) => (
                        <ProjectCard key={project.title} project={project} index={i} />
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-center mt-12"
                >
                    <button className="btn-outline text-sm">
                        View All Projects <ArrowRight size={16} />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
