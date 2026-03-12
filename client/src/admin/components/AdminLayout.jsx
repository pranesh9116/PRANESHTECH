import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const pageTitles = {
    '/admin': 'Dashboard',
    '/admin/contacts': 'Contacts',
    '/admin/services': 'Services',
    '/admin/blog': 'Blog Posts',
    '/admin/users': 'Users',
    '/admin/settings': 'Settings',
};

export default function AdminLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const { pathname } = useLocation();
    const title = pageTitles[pathname] || 'Admin';
    const offset = collapsed ? 'lg:ml-16' : 'lg:ml-60';

    return (
        <div className="min-h-screen bg-dark-900 text-white relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent-purple/5 rounded-full blur-[100px] pointer-events-none" />

            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
            <TopBar title={title} collapsed={collapsed} />
            <main className={`${offset} pt-16 transition-all duration-300 min-h-screen relative z-10`}>
                <div className="p-8 max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
