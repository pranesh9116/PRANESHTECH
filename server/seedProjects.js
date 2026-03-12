require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const projects = [
    {
        title: 'E-Commerce Platform',
        category: 'Full Stack',
        desc: 'A high-performance e-commerce solution with real-time inventory, AI recommendations, and seamless checkout.',
        tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        gradient: 'from-primary-500/20 to-accent-purple/20',
        accent: '#5b6ef5',
        githubUrl: 'https://github.com/praneshtech',
        liveUrl: 'https://praneshtech.co'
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

const seedProjects = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');

        await Project.deleteMany();
        console.log('Old projects cleared (if any).');

        await Project.insertMany(projects);
        console.log('Original projects seeded successfully into DB.');

        process.exit();
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

seedProjects();
