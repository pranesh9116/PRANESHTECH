import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';
import api from '../utils/api';

const DEFAULT_TEAM = [
    { _id: '1', name: 'Pranesh Kumar', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', color: '#5b6ef5', github: '#', linkedin: '#', twitter: '#' },
    { _id: '2', name: 'Ananya Rao', role: 'Lead Frontend Developer', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', color: '#e040fb', github: '#', linkedin: '#', twitter: '#' },
    { _id: '3', name: 'Karthik Nair', role: 'Backend Architect', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', color: '#00e5ff', github: '#', linkedin: '#', twitter: '#' },
    { _id: '4', name: 'Divya Sharma', role: 'UI/UX Designer', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', color: '#7c3aed', github: '#', linkedin: '#', twitter: '#' },
];

function TeamCard({ member, index }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });

    return (
        <motion.div ref={ref} initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }} whileHover={{ y: -6 }} className="group relative flex flex-col items-center">
            <div className="relative mb-5">
                <div className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" style={{ backgroundColor: member.color }} />
                <div className="absolute -inset-1.5 rounded-full border border-dashed opacity-0 group-hover:opacity-100 transition-all duration-500 rotate-0 group-hover:rotate-180" style={{ borderColor: member.color }} />
                <div className="w-40 h-40 rounded-full select-none overflow-hidden relative z-10 border-2 border-dark-800 shadow-xl group-hover:border-transparent transition-colors duration-300 pointer-events-none">
                    {member.image
                        ? <img src={member.image} alt={member.name} className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
                        : <div className="w-full h-full flex items-center justify-center text-white font-bold text-3xl" style={{ background: member.color }}>{member.name?.[0]}</div>
                    }
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent opacity-60" />
                </div>
            </div>
            <h3 className="font-display font-semibold text-white text-xl mb-1">{member.name}</h3>
            <p className="text-sm font-medium tracking-wide mb-4" style={{ color: `${member.color}bb` }}>{member.role}</p>
            <div className="flex items-center gap-3">
                {member.github && member.github !== '#' && <motion.a href={member.github} target="_blank" rel="noreferrer" whileHover={{ scale: 1.15, y: -2 }} className="text-gray-500 hover:text-white transition-colors"><Github size={18} /></motion.a>}
                {member.linkedin && member.linkedin !== '#' && <motion.a href={member.linkedin} target="_blank" rel="noreferrer" whileHover={{ scale: 1.15, y: -2 }} className="text-gray-500 hover:text-white transition-colors"><Linkedin size={18} /></motion.a>}
                {member.twitter && member.twitter !== '#' && <motion.a href={member.twitter} target="_blank" rel="noreferrer" whileHover={{ scale: 1.15, y: -2 }} className="text-gray-500 hover:text-white transition-colors"><Twitter size={18} /></motion.a>}
            </div>
        </motion.div>
    );
}

export default function TeamSection() {
    const titleRef = useRef(null);
    const inView = useInView(titleRef, { once: true });
    const [team, setTeam] = useState(DEFAULT_TEAM);

    useEffect(() => {
        api.get('/site/team')
            .then(({ data }) => { if (data?.data?.length) setTeam(data.data); })
            .catch(() => { });
    }, []);

    return (
        <section id="team" className="py-24 bg-dark-900 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-900/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-purple/5 rounded-full blur-3xl pointer-events-none" />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div ref={titleRef} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-16">
                    <span className="text-sm font-semibold text-accent-cyan uppercase tracking-widest mb-3 block">The People Behind the Magic</span>
                    <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">Meet Our <span className="text-gradient-cyan">Team</span></h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg leading-relaxed">A passionate crew united by a love for technology and a drive to build things that matter.</p>
                </motion.div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8 relative">
                    {team.map((member, i) => <TeamCard key={member._id} member={member} index={i} />)}
                </div>
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="mt-20 pt-10 border-t border-white/5 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
                    <span className="text-gray-400 text-sm">Want to join this amazing team?</span>
                    <button className="btn-outline text-xs px-5 py-2 hover:bg-white/5 border-white/10 hover:border-primary-500/40">View Current Openings</button>
                </motion.div>
            </div>
        </section>
    );
}
