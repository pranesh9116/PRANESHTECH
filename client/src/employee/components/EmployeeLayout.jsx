import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import EmployeeSidebar from './Sidebar';

export default function EmployeeLayout() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="min-h-screen bg-dark-900 flex">
            {/* Ambient bg */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-900/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-0 left-60 w-[400px] h-[400px] bg-accent-purple/5 rounded-full blur-[100px]" />
                <div className="absolute inset-0 opacity-[0.015]"
                    style={{ backgroundImage: 'linear-gradient(#5b6ef5 1px, transparent 1px), linear-gradient(90deg, #5b6ef5 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
            </div>

            <EmployeeSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

            {/* Main content */}
            <main className="flex-1 lg:ml-60 relative z-10 min-h-screen">
                <div className="px-6 py-7 lg:px-8 max-w-6xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
