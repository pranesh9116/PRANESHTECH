import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Shield, ShieldOff, Search } from 'lucide-react';
import api from '../api';

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        api.get('/admin/auth/all').then(({ data }) => setUsers(data.data || []))
            .catch(() => setUsers([]))
            .finally(() => setLoading(false));
    }, []);

    const filtered = users.filter(u => {
        const matchesSearch = u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' ? true : (filter === 'Verified' ? u.isVerified : !u.isVerified);
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">Users</h2>
                    <p className="text-gray-500 text-sm mt-1">{filtered.length} registered admins</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto">
                    <div className="relative w-full sm:w-auto">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search admins..."
                            className="w-full sm:w-52 bg-dark-800 border border-dark-600 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50 transition-all" />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        {['All', 'Verified', 'Pending'].map(c => (
                            <button key={c} onClick={() => setFilter(c)}
                                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${filter === c ? 'bg-primary-500 text-white shadow-glow-primary' : 'bg-dark-800 border border-dark-600 text-gray-400 hover:text-white'}`}>
                                {c}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-dark-800 border border-dark-700/50 shadow-card hover:shadow-card-hover transition-shadow rounded-2xl overflow-hidden">
                {loading ? (
                    <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-14 bg-dark-600 rounded-xl animate-pulse" />)}</div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-16 text-gray-500">
                        <p>No users found.</p>
                        <p className="text-xs text-gray-600 mt-2">No admins registered yet.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b border-dark-600 bg-dark-900/50">
                                <tr className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                                    <th className="px-5 py-4 text-left">Name</th>
                                    <th className="px-5 py-4 text-left">Email</th>
                                    <th className="px-5 py-4 text-left">Role</th>
                                    <th className="px-5 py-4 text-left">Verified</th>
                                    <th className="px-5 py-4 text-left">Last Login</th>
                                    <th className="px-5 py-4 text-left">Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dark-700">
                                {filtered.map((u) => (
                                    <tr key={u._id} className="hover:bg-dark-700/50 transition-colors group">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-btn-gradient shadow-glow-primary flex items-center justify-center text-xs font-bold flex-shrink-0 group-hover:shadow-glow-pink transition-shadow">
                                                    {u.name?.[0]?.toUpperCase()}
                                                </div>
                                                <span className="text-white font-medium">{u.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-gray-400">{u.email}</td>
                                        <td className="px-5 py-4">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin' ? 'bg-purple-500/15 text-purple-400' : 'bg-blue-500/15 text-blue-400'}`}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.isVerified ? 'bg-green-500/15 text-green-400' : 'bg-gray-500/15 text-gray-400'}`}>
                                                {u.isVerified ? 'Verified' : 'Pending'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-gray-500 text-xs">{u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : '—'}</td>
                                        <td className="px-5 py-4 text-gray-500 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
