import React, { useState, useEffect } from 'react';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api';

export default function SiteGeneralPage() {
    const [content, setContent] = useState({
        heroTitle: '',
        heroSubtitle: '',
        footerDescription: '',
        contactEmail: '',
        contactPhone: '',
        githubUrl: '',
        twitterUrl: '',
        linkedinUrl: '',
        instagramUrl: '',
    });
    const [navbar, setNavbar] = useState({ navbarBrandName: 'Pranesh Tech' });
    const [proposal, setProposal] = useState({
        heading: 'Request a Project Proposal',
        subheading: "Tell us about your next big idea. We'll get back to you with a comprehensive plan and estimate.",
        badgeText: 'Get An Estimate',
    });
    const [contactSec, setContactSec] = useState({
        heading: 'Get in Touch',
        subheading: "We'd love to hear from you.",
        address: '123 Innovation Ave,\nBangalore, 560001',
        officeHours: 'Mon - Fri, 9 AM - 6 PM',
    });
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState(null);

    useEffect(() => {
        api.get('/system/settings')
            .then(({ data }) => {
                if (data.success && data.data) {
                    const d = data.data;
                    if (d.siteContent) setContent(prev => ({ ...prev, ...d.siteContent }));
                    if (d.navbarBrandName) setNavbar({ navbarBrandName: d.navbarBrandName });
                    if (d.proposalSection) setProposal(prev => ({ ...prev, ...d.proposalSection }));
                    if (d.contactSection) setContactSec(prev => ({ ...prev, ...d.contactSection }));
                }
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        setStatus(null);
        try {
            const { data } = await api.put('/system/settings', {
                siteContent: content,
                navbarBrandName: navbar.navbarBrandName,
                proposalSection: proposal,
                contactSection: contactSec,
            });
            if (data.success) setStatus('success');
        } catch (err) {
            setStatus('Failed to save content settings.');
        }
    };

    if (loading) return <div className="animate-pulse space-y-4 pt-4"><div className="h-40 bg-dark-800 rounded-2xl w-full"></div></div>;

    return (
        <form onSubmit={handleSave} className="space-y-6 pt-2">

            {status === 'success' && (
                <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-2.5">
                    <CheckCircle size={16} /> Site content updated successfully! Changes are now live on the website.
                </div>
            )}
            {status && status !== 'success' && (
                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5">
                    <AlertCircle size={16} /> {status}
                </div>
            )}

            {/* ── Navbar ─────────────────────────────── */}
            <div className="bg-dark-800 border border-dark-700/50 p-6 rounded-2xl shadow-card">
                <h3 className="text-base font-semibold text-white mb-4">Navbar</h3>
                <div className="max-w-xs">
                    <label className="text-sm text-gray-400 font-medium mb-1 block">Brand / Company Name</label>
                    <input value={navbar.navbarBrandName} onChange={e => setNavbar({ navbarBrandName: e.target.value })}
                        className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                </div>
            </div>

            {/* ── Homepage Hero ───────────────────────── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-dark-800 border border-dark-700/50 p-6 rounded-2xl shadow-card">
                    <h3 className="text-base font-semibold text-white mb-4">Homepage Hero</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Hero Title</label>
                            <input value={content.heroTitle} onChange={e => setContent({ ...content, heroTitle: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Hero Subtitle</label>
                            <textarea value={content.heroSubtitle} onChange={e => setContent({ ...content, heroSubtitle: e.target.value })} rows={3}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
                        </div>
                    </div>
                </div>

                {/* ── Contact Info ───────────────────────── */}
                <div className="bg-dark-800 border border-dark-700/50 p-6 rounded-2xl shadow-card">
                    <h3 className="text-base font-semibold text-white mb-4">Global Contact Info</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Public Email</label>
                            <input type="email" value={content.contactEmail} onChange={e => setContent({ ...content, contactEmail: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Public Phone</label>
                            <input value={content.contactPhone} onChange={e => setContent({ ...content, contactPhone: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>
                </div>

                {/* ── Contact Section Content ─────────────────── */}
                <div className="bg-dark-800 border border-dark-700/50 p-6 rounded-2xl shadow-card">
                    <h3 className="text-base font-semibold text-white mb-4">Contact US Section</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Heading</label>
                            <input value={contactSec.heading} onChange={e => setContactSec({ ...contactSec, heading: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Subheading</label>
                            <input value={contactSec.subheading} onChange={e => setContactSec({ ...contactSec, subheading: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Address</label>
                            <textarea value={contactSec.address} onChange={e => setContactSec({ ...contactSec, address: e.target.value })} rows={2}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Office Hours</label>
                            <input value={contactSec.officeHours} onChange={e => setContactSec({ ...contactSec, officeHours: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>
                </div>

                {/* ── Proposal Section ─────────────────── */}
                <div className="bg-dark-800 border border-dark-700/50 p-6 rounded-2xl shadow-card">
                    <h3 className="text-base font-semibold text-white mb-4">Proposal / CTA Section</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Section Badge Text</label>
                            <input value={proposal.badgeText} onChange={e => setProposal({ ...proposal, badgeText: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Heading</label>
                            <input value={proposal.heading} onChange={e => setProposal({ ...proposal, heading: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Subheading</label>
                            <textarea value={proposal.subheading} onChange={e => setProposal({ ...proposal, subheading: e.target.value })} rows={3}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
                        </div>
                    </div>
                </div>

                {/* ── Footer & Socials ──────────────────── */}
                <div className="bg-dark-800 border border-dark-700/50 p-6 rounded-2xl shadow-card">
                    <h3 className="text-base font-semibold text-white mb-4">Footer & Social Links</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Footer Description</label>
                            <textarea value={content.footerDescription} onChange={e => setContent({ ...content, footerDescription: e.target.value })} rows={2}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50 resize-none" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">GitHub URL</label>
                            <input value={content.githubUrl} onChange={e => setContent({ ...content, githubUrl: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">LinkedIn URL</label>
                            <input value={content.linkedinUrl} onChange={e => setContent({ ...content, linkedinUrl: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">X URL</label>
                            <input value={content.twitterUrl} onChange={e => setContent({ ...content, twitterUrl: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 font-medium mb-1 block">Instagram URL</label>
                            <input value={content.instagramUrl} onChange={e => setContent({ ...content, instagramUrl: e.target.value })}
                                className="w-full bg-dark-900 border border-dark-600 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500/50" />
                        </div>
                    </div>
                </div>
            </div>

            <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-btn-gradient shadow-glow-primary hover:shadow-glow-pink text-white text-sm font-semibold rounded-xl transition-all">
                <Save size={16} /> Publish All Changes
            </button>
        </form>
    );
}
