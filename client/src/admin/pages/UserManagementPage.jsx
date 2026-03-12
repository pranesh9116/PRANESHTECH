import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Users, ShieldAlert } from 'lucide-react';
import ClientsPage from './ClientsPage';
import EmployeesPage from './EmployeesPage';
import AdminsPage from './UsersPage';

const TABS = [
    { id: 'clients', label: 'Clients', icon: Building2 },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'admins', label: 'Admins', icon: ShieldAlert },
];

export default function UserManagementPage() {
    const [tab, setTab] = useState('clients');

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-white">User Management</h2>
                <p className="text-gray-500 text-sm mt-1">Manage global access for all clients, employees, and administrators.</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-dark-800 border border-dark-700/50 rounded-xl p-1 w-fit">
                {TABS.map(t => {
                    const Icon = t.icon;
                    return (
                        <button key={t.id} onClick={() => setTab(t.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.id ? 'bg-primary-500/15 text-primary-300 border border-primary-500/30' : 'text-gray-400 hover:text-white'}`}>
                            <Icon size={15} />{t.label}
                        </button>
                    );
                })}
            </div>

            <div className="pt-2">
                <AnimatePresence mode="wait">
                    <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.15 }}>
                        {tab === 'clients' && <div className="mt-[-1rem]"><ClientsPage /></div>}
                        {tab === 'employees' && <div className="mt-[-1rem]"><EmployeesPage /></div>}
                        {tab === 'admins' && <div className="mt-[-1rem]"><AdminsPage /></div>}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
