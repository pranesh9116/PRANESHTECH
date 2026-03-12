require('dotenv').config();
const mongoose = require('mongoose');
const AdminUser = require('./models/AdminUser');
const ClientUser = require('./models/ClientUser');
const EmployeeUser = require('./models/EmployeeUser');

const seed = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // ─── ADMIN ACCOUNTS ────────────────────────────────────────────────────────
    const adminAccounts = [
        {
            name: 'Pramod Gurjar',
            email: 'gurjarpramod3307@gmail.com',
            password: 'Admin@1234',
            permissions: ['contacts', 'services', 'projects', 'blog', 'users', 'employees', 'settings'],
        },
        {
            name: 'Test Admin',
            email: 'admin@praneshtech.co',
            password: 'Admin@1234',
            permissions: ['contacts', 'services', 'projects'],
        },
    ];

    for (const acc of adminAccounts) {
        const existing = await AdminUser.findOne({ email: acc.email });
        if (existing) {
            existing.name = acc.name;
            existing.password = acc.password;
            existing.permissions = acc.permissions;
            await existing.save();
            console.log(`✏️  Admin updated: ${acc.email}`);
        } else {
            await AdminUser.create(acc);
            console.log(`✅  Admin created: ${acc.email}`);
        }
    }

    // ─── EMPLOYEE ACCOUNTS ─────────────────────────────────────────────────────
    const employeeAccounts = [
        {
            name: 'Ravi Sharma',
            email: 'ravi@praneshtech.co',
            password: 'Employee@1234',
            jobTitle: 'Full Stack Developer',
            skills: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        },
        {
            name: 'Priya Meena',
            email: 'priya@praneshtech.co',
            password: 'Employee@1234',
            jobTitle: 'UI/UX Designer',
            skills: ['Figma', 'Adobe XD', 'Framer', 'CSS'],
        },
        {
            name: 'Test Employee',
            email: 'employee@praneshtech.co',
            password: 'Employee@1234',
            jobTitle: 'Backend Developer',
            skills: ['Node.js', 'Express', 'PostgreSQL'],
        },
    ];

    for (const acc of employeeAccounts) {
        const existing = await EmployeeUser.findOne({ email: acc.email });
        if (existing) {
            existing.name = acc.name;
            existing.password = acc.password;
            existing.jobTitle = acc.jobTitle;
            existing.skills = acc.skills;
            await existing.save();
            console.log(`✏️  Employee updated: ${acc.email}`);
        } else {
            await EmployeeUser.create(acc);
            console.log(`✅  Employee created: ${acc.email}`);
        }
    }

    // ─── CLIENT ACCOUNTS ───────────────────────────────────────────────────────
    const clientAccounts = [
        {
            name: 'Amit Patel',
            email: 'amit@client.com',
            password: 'Client@1234',
            phone: '+91-9876543210',
            company: 'Patel Enterprises',
            isVerified: true,
        },
        {
            name: 'Test Client',
            email: 'client@praneshtech.co',
            password: 'Client@1234',
            phone: '+91-9000000000',
            company: 'Test Corp',
            isVerified: true,
        },
    ];

    for (const acc of clientAccounts) {
        const existing = await ClientUser.findOne({ email: acc.email });
        if (existing) {
            existing.name = acc.name;
            existing.password = acc.password;
            existing.isVerified = acc.isVerified;
            await existing.save();
            console.log(`✏️  Client updated: ${acc.email}`);
        } else {
            await ClientUser.create(acc);
            console.log(`✅  Client created: ${acc.email}`);
        }
    }

    console.log('\n🎉 All test accounts seeded!\n');
    console.log('─────────────────────────────────────────────────────────');
    console.log('ADMIN ACCOUNTS  →  POST /api/admin/auth/login');
    adminAccounts.forEach(a => console.log(`  📧 ${a.email}  🔑 ${a.password}`));
    console.log('\nEMPLOYEE ACCOUNTS  →  POST /api/employee/auth/login');
    employeeAccounts.forEach(a => console.log(`  📧 ${a.email}  🔑 ${a.password}`));
    console.log('\nCLIENT ACCOUNTS  →  POST /api/client/auth/login');
    clientAccounts.forEach(a => console.log(`  📧 ${a.email}  🔑 ${a.password}`));
    console.log('─────────────────────────────────────────────────────────\n');

    process.exit(0);
};

seed().catch(err => { console.error('❌ Seed error:', err); process.exit(1); });
