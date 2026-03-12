import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Briefcase, MessageSquare, LayoutTemplate, Users, Star, BarChart2 } from 'lucide-react';
import ProjectsPage from './ProjectsPage';
import ServicesPage from './ServicesPage';
import ContactsPage from './ContactsPage';
import SiteGeneralPage from './SiteGeneralPage';
import TeamPage from './TeamPage';
import TestimonialsPage from './TestimonialsPage';
import StatsEditorPage from './StatsEditorPage';

const TABS = [
    { id: 'general', label: 'General', icon: LayoutTemplate, desc: 'Hero, footer, links' },
    { id: 'stats', label: 'Stats', icon: BarChart2, desc: 'Homepage stat numbers' },
    { id: 'team', label: 'Team', icon: Users, desc: 'Team member cards' },
    { id: 'testimonials', label: 'Testimonials', icon: Star, desc: 'Client reviews' },
    { id: 'projects', label: 'Projects', icon: Code, desc: 'Portfolio projects' },
    { id: 'services', label: 'Services', icon: Briefcase, desc: 'Services offered' },
    { id: 'contacts', label: 'Contacts', icon: MessageSquare, desc: 'Contact submissions' },
];

export default function ContentPage() {
    const [tab, setTab] = useState('general');

    const active = TABS.find(t => t.id === tab);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-white">Site Content</h2>
                <p className="text-gray-500 text-sm mt-1">Manage everything visible on your public website, client portal, and more.</p>
            </div>

            {/* Tab bar */}
            <div className="flex gap-1 flex-wrap bg-dark-800 border border-dark-700/50 rounded-xl p-1.5">
                {TABS.map(t => {
                    const Icon = t.icon;
                    const isActive = tab === t.id;
                    return (
                        <button key={t.id} onClick={() => setTab(t.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${isActive ? 'bg-primary-500/15 text-primary-300 border border-primary-500/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                            <Icon size={14} />{t.label}
                        </button>
                    );
                })}
            </div>

            {/* Section label */}
            {active && (
                <div className="flex items-center gap-2 border-b border-dark-700/40 pb-3">
                    <active.icon size={16} className="text-primary-400" />
                    <span className="text-white font-semibold">{active.label}</span>
                    <span className="text-gray-500 text-sm">— {active.desc}</span>
                </div>
            )}

            <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.15 }}>
                    {tab === 'general' && <SiteGeneralPage />}
                    {tab === 'stats' && <StatsEditorPage />}
                    {tab === 'team' && <TeamPage />}
                    {tab === 'testimonials' && <TestimonialsPage />}
                    {tab === 'projects' && <div className="mt-[-1rem]"><ProjectsPage /></div>}
                    {tab === 'services' && <div className="mt-[-1rem]"><ServicesPage /></div>}
                    {tab === 'contacts' && <div className="mt-[-1rem]"><ContactsPage /></div>}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
