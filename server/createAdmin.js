require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');

        const email = 'gurjarpramod3307@gmail.com';
        const passwordPlain = '12345678';

        let user = await User.findOne({ email });

        if (user) {
            console.log('User exists. Updating to admin and setting password...');
            user.role = 'admin';
            user.password = passwordPlain;
            user.isVerified = true;
            await user.save();
        } else {
            console.log('Creating new admin user...');
            user = await User.create({
                name: 'Pramod Gurjar',
                email: email,
                password: passwordPlain,
                role: 'admin',
                isVerified: true
            });
        }
        console.log('Admin account ready:', user.email);
        process.exit();
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

createAdmin();
