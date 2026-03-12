/**
 * Seed client test data:
 *   — a test ClientUser account
 *   — 3 sample ClientProjects
 *   — 3 sample ClientInvoices
 *   — 1 sample ClientMessageThread
 *
 * Run: node seedClientData.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const ClientUser = require('./models/ClientUser');
const ClientProject = require('./models/ClientProject');
const ClientInvoice = require('./models/ClientInvoice');
const ClientMessageThread = require('./models/ClientMessageThread');

async function seed() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅  MongoDB connected');

    // ── Client User ──────────────────────────────────────
    let client = await ClientUser.findOne({ email: 'client@praneshtech.in' });
    if (!client) {
        client = await ClientUser.create({
            name: 'Alex Johnson',
            email: 'client@praneshtech.in',
            password: 'client123',
            phone: '+91 9876543210',
            company: 'Pranesh Tech Inc.',
            isVerified: true,
        });
        console.log('✅  Created ClientUser:', client.email);
    } else {
        console.log('ℹ️   ClientUser already exists:', client.email);
    }

    // ── Projects ──────────────────────────────────────────
    const existingProjects = await ClientProject.find({ client: client._id });
    if (existingProjects.length === 0) {
        await ClientProject.insertMany([
            {
                client: client._id,
                title: 'E-commerce Redesign',
                category: 'Web Application',
                description: 'Complete UI/UX overhaul of the retail e-commerce platform with modern design and improved checkout flow.',
                status: 'active',
                phase: 'UI Development',
                progress: 65,
                deadline: new Date('2024-10-24'),
                hoursLogged: 120,
                team: [
                    { name: 'Pranesh', avatar: '', role: 'Lead Dev' },
                    { name: 'Arun', avatar: '', role: 'UI Designer' },
                    { name: 'Suresh', avatar: '', role: 'Backend Dev' },
                ],
                milestones: [
                    { name: 'Design System', completed: true },
                    { name: 'Homepage', completed: true },
                    { name: 'Product Pages', completed: false },
                    { name: 'Checkout Flow', completed: false },
                ],
                tags: ['React', 'Tailwind', 'Node.js'],
            },
            {
                client: client._id,
                title: 'API Integration',
                category: 'Backend APIs',
                description: 'Payment gateway and third-party API integrations for fintech platform, including Razorpay and Stripe.',
                status: 'testing',
                phase: 'QA Sandbox',
                progress: 90,
                deadline: new Date('2024-10-25'),
                hoursLogged: 228,
                team: [
                    { name: 'Pranesh', avatar: '', role: 'Backend Dev' },
                    { name: 'Kavya', avatar: '', role: 'QA Engineer' },
                ],
                milestones: [
                    { name: 'API Design', completed: true },
                    { name: 'Integration', completed: true },
                    { name: 'Security Audit', completed: true },
                    { name: 'QA Testing', completed: false },
                ],
                tags: ['Node.js', 'REST API', 'Razorpay'],
            },
            {
                client: client._id,
                title: 'AWS Cloud Migration',
                category: 'Cloud Infrastructure',
                description: 'Migrating legacy on-premise servers to AWS infrastructure with auto-scaling and cost optimization.',
                status: 'active',
                phase: 'Infrastructure Setup',
                progress: 30,
                deadline: new Date('2024-12-12'),
                hoursLogged: 0,
                team: [
                    { name: 'Pranesh', avatar: '', role: 'DevOps' },
                ],
                milestones: [
                    { name: 'Architecture Planning', completed: true },
                    { name: 'Server Migration', completed: false },
                    { name: 'Database Migration', completed: false },
                    { name: 'Go Live', completed: false },
                ],
                tags: ['AWS', 'Docker', 'Terraform'],
            },
        ]);
        console.log('✅  Created 3 ClientProjects');
    } else {
        console.log('ℹ️   ClientProjects already seeded');
    }

    // ── Invoices ──────────────────────────────────────────
    const existingInvoices = await ClientInvoice.find({ client: client._id });
    if (existingInvoices.length === 0) {
        await ClientInvoice.insertMany([
            {
                client: client._id,
                invoiceNumber: 'INV-2024-001',
                billingDate: new Date('2023-10-24'),
                dueDate: new Date('2023-11-10'),
                amount: 4500,
                status: 'paid',
                paidAt: new Date('2023-11-05'),
                description: 'UI/UX Phase 1',
                project: 'E-commerce Redesign',
            },
            {
                client: client._id,
                invoiceNumber: 'INV-2024-002',
                billingDate: new Date('2023-11-02'),
                dueDate: new Date('2023-11-20'),
                amount: 1200,
                status: 'pending',
                description: 'API Integration Milestone 1',
                project: 'API Integration',
            },
            {
                client: client._id,
                invoiceNumber: 'INV-2024-003',
                billingDate: new Date('2023-10-15'),
                dueDate: new Date('2023-10-30'),
                amount: 2850,
                status: 'overdue',
                description: 'Cloud Architecture Design',
                project: 'AWS Cloud Migration',
            },
            {
                client: client._id,
                invoiceNumber: 'INV-2024-004',
                billingDate: new Date('2023-10-05'),
                dueDate: new Date('2023-10-20'),
                amount: 3900,
                status: 'paid',
                paidAt: new Date('2023-10-18'),
                description: 'Backend API Development',
                project: 'API Integration',
            },
        ]);
        console.log('✅  Created 4 ClientInvoices');
    } else {
        console.log('ℹ️   ClientInvoices already seeded');
    }

    // ── Messages ──────────────────────────────────────────
    const existingThreads = await ClientMessageThread.find({ client: client._id });
    if (existingThreads.length === 0) {
        await ClientMessageThread.create({
            client: client._id,
            subject: 'Re: API Documentation',
            lastMessageAt: new Date(),
            messages: [
                {
                    sender: 'admin',
                    senderName: 'Pranesh Tech',
                    text: 'Hi! I was looking at the documentation you shared yesterday. I think we need to update the authentication endpoints section.',
                    read: true,
                    createdAt: new Date(Date.now() - 3600000 * 3),
                },
                {
                    sender: 'client',
                    senderName: 'Alex Johnson',
                    text: "Absolutely. I've noticed some inconsistencies there too. Do you have specific parts in mind or should I do a full pass?",
                    read: true,
                    createdAt: new Date(Date.now() - 3600000 * 2),
                },
                {
                    sender: 'admin',
                    senderName: 'Pranesh Tech',
                    text: 'Can we review the latest API docs together? Maybe a quick screen share would be faster than texting back and forth.',
                    read: false,
                    createdAt: new Date(Date.now() - 900000),
                },
            ],
            clientUnread: 1,
            adminUnread: 0,
        });
        console.log('✅  Created ClientMessageThread');
    } else {
        console.log('ℹ️   ClientMessageThreads already seeded');
    }

    console.log('\n🎉  Client seeding complete!');
    console.log('─────────────────────────────────────────');
    console.log('  URL:      http://localhost:5000 (or your domain)/client');
    console.log('  Email:    client@praneshtech.in');
    console.log('  Password: client123');
    console.log('─────────────────────────────────────────');
    process.exit(0);
}

seed().catch(err => {
    console.error('❌  Seeding failed:', err);
    process.exit(1);
});
