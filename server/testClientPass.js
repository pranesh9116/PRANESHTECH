const mongoose = require('mongoose');
const ClientUser = require('./models/ClientUser');
require('dotenv').config();

async function checkPass() {
    await mongoose.connect(process.env.MONGO_URI);
    const client = await ClientUser.findOne({ email: 'client@praneshtech.in' }).select('+password');
    if (!client) {
        console.log('Client not found');
    } else {
        console.log('Client found, hash:', client.password);
        const match = await client.matchPassword('client123');
        console.log('Match client123:', match);
    }
    process.exit(0);
}

checkPass();
