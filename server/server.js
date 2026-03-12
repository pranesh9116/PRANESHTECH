const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config();

// Route imports
const contactRoutes = require('./routes/contact');
const serviceRoutes = require('./routes/services');
const projectRoutes = require('./routes/projects');
const employeeRoutes = require('./routes/employee');
const clientRoutes = require('./routes/client');
const siteContentRoutes = require('./routes/siteContent');

// ── New separated auth routes ────────────────────────────────────────────────
const adminAuthRoutes = require('./routes/adminAuth');
const clientAuthRoutes = require('./routes/clientAuth');
const employeeAuthRoutes = require('./routes/employeeAuth');
const systemRoutes = require('./routes/system');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── Serve uploaded files publicly ─────────────────────────────────────────────
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/client/auth', clientAuthRoutes);
app.use('/api/employee/auth', employeeAuthRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/employee', employeeRoutes);
app.use('/api/client', clientRoutes);
app.use('/api/system', systemRoutes);
app.use('/api/site', siteContentRoutes);

// Health check
app.get('/api/health', (req, res) =>
    res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

// ─── MongoDB Connection ───────────────────────────────────────────────────────
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅  MongoDB connected');
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () =>
            console.log(`🚀  Server running on http://localhost:${PORT}`)
        );
    })
    .catch((err) => {
        console.error('❌  MongoDB connection error:', err.message);
        process.exit(1);
    });

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Internal Server Error',
    });
});
