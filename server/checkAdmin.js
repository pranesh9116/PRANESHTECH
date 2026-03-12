const mongoose = require('mongoose');
const AdminUser = require('./models/AdminUser');
require('dotenv').config();

async function checkAdmin() {
    await mongoose.connect(process.env.MONGO_URI);
    const admin = await AdminUser.findOne({});
    if (!admin) {
        console.log('No admin found. Seed one.');
    } else {
        console.log('Found admin:', admin.email);
    }
    process.exit(0);
}

checkAdmin();
