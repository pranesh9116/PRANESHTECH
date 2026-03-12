const mongoose = require('mongoose');

const SettingsSchema = new mongoose.Schema({
    isGlobal: { type: Boolean, default: true, unique: true },
    enable2FA: { type: Boolean, default: false },
    clientPermissions: {
        canViewProjects: { type: Boolean, default: true },
        canViewInvoices: { type: Boolean, default: true },
        canMessageAdmin: { type: Boolean, default: true },
    },
    employeePermissions: {
        canViewAllProjects: { type: Boolean, default: false },
        canUpdateTasks: { type: Boolean, default: true },
        canAssignTasks: { type: Boolean, default: false },
    },
    siteContent: {
        heroTitle: { type: String, default: 'Crafting Digital Experiences' },
        heroSubtitle: { type: String, default: 'We build scalable, high-performance web applications.' },
        footerDescription: { type: String, default: 'Building scalable, high-performance web applications with cutting-edge technologies.' },
        contactEmail: { type: String, default: 'hello@praneshtech.in' },
        contactPhone: { type: String, default: '+91 123 456 7890' },
        githubUrl: { type: String, default: '#' },
        twitterUrl: { type: String, default: '#' },
        linkedinUrl: { type: String, default: '#' },
        instagramUrl: { type: String, default: '#' },
    },
    siteStats: {
        type: [{
            title: String,
            value: String,
            subtitle: String,
        }],
        default: [
            { title: 'Projects Completed', value: '150+', subtitle: 'Successful Projects' },
            { title: 'Happy Clients', value: '50+', subtitle: 'Worldwide Clients Served' },
            { title: 'Years Experience', value: '5+', subtitle: 'Industry Expertise (MERN)' },
            { title: 'Client Satisfaction', value: '99%', subtitle: 'Robust Solutions Delivered' },
        ]
    },
    navbarBrandName: { type: String, default: 'Pranesh Tech' },
    proposalSection: {
        heading: { type: String, default: 'Request a Project Proposal' },
        subheading: { type: String, default: "Tell us about your next big idea. We'll get back to you with a comprehensive plan and estimate." },
        badgeText: { type: String, default: 'Get An Estimate' },
    },
    contactSection: {
        heading: { type: String, default: 'Get in Touch' },
        subheading: { type: String, default: "We'd love to hear from you." },
        address: { type: String, default: '123 Innovation Ave,\nBangalore, 560001' },
        officeHours: { type: String, default: 'Mon - Fri, 9 AM - 6 PM' },
    },
});

module.exports = mongoose.model('Settings', SettingsSchema);
