import React, { useState, useEffect } from 'react';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api';

export default function SettingsPage() {
    const [appSettings, setAppSettings] = useState({
        enable2FA: false,
        clientPermissions: { canViewProjects: true, canViewInvoices: true, canMessageAdmin: true },
        employeePermissions: { canViewAllProjects: false, canUpdateTasks: true, canAssignTasks: false }
    });
    const [loadingSettings, setLoadingSettings] = useState(true);
    const [appStatus, setAppStatus] = useState(null);

    useEffect(() => {
        api.get('/system/settings')
            .then(({ data }) => {
                if (data.success && data.data) {
                    setAppSettings(prev => ({
                        enable2FA: data.data.enable2FA ?? prev.enable2FA,
                        clientPermissions: { ...prev.clientPermissions, ...(data.data.clientPermissions || {}) },
                        employeePermissions: { ...prev.employeePermissions, ...(data.data.employeePermissions || {}) }
                    }));
                }
            })
            .catch(() => {})
            .finally(() => setLoadingSettings(false));
    }, []);

    const saveAppSettings = async (e) => {
        e.preventDefault(); setAppStatus(null);
        try {
            const { data } = await api.put('/system/settings', appSettings);
            if (data.success) {
                setAppSettings(data.data);
                setAppStatus('success');
                setTimeout(() => setAppStatus(null), 3000);
            }
        } catch { setAppStatus('Failed to save settings'); }
    };

    return (
        <div className="max-w-2xl space-y-8">
            <div>
                <h2 className="text-2xl font-bold text-white">Settings</h2>
                <p className="text-gray-500 text-sm mt-1">
                    Manage application permissions and security settings.
                </p>
            </div>

            {/* Application Settings (Permissions & 2FA) */}
            <div className="bg-dark-800 border border-dark-700/50 shadow-card hover:shadow-card-hover transition-shadow rounded-2xl p-7 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-[40px] pointer-events-none" />
                <h3 className="font-semibold text-white text-lg mb-5 relative z-10">Application Settings</h3>

                {appStatus === 'success' && (
                    <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-xl px-4 py-2.5 mb-4">
                        <CheckCircle size={16} /> Application settings updated successfully.
                    </div>
                )}
                {appStatus && appStatus !== 'success' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5 mb-4">
                        <AlertCircle size={16} /> {appStatus}
                    </div>
                )}

                {loadingSettings ? (
                    <div className="animate-pulse space-y-4">
                        <div className="h-6 w-1/3 bg-dark-600 rounded"></div>
                        <div className="h-10 bg-dark-600 rounded"></div>
                    </div>
                ) : (
                    <form onSubmit={saveAppSettings} className="space-y-6 relative z-10">
                        {/* 2FA Toggle */}
                        <div className="flex items-center gap-3">
                            <button type="button" onClick={() => setAppSettings({ ...appSettings, enable2FA: !appSettings.enable2FA })}
                                className={`w-10 h-6 rounded-full transition-all ${appSettings.enable2FA ? 'bg-green-500' : 'bg-dark-600'} relative`}>
                                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${appSettings.enable2FA ? 'left-4' : 'left-0.5'}`} />
                            </button>
                            <span className="text-gray-300 text-sm font-medium">Require Two-Factor Authentication (2FA) globally</span>
                        </div>

                        {/* Client Permissions */}
                        <div className="space-y-3 border-t border-dark-700/50 pt-4">
                            <h4 className="text-white font-medium text-sm">Client Portal Permissions</h4>
                            {[
                                { key: 'canViewProjects', label: 'Clients can view their projects' },
                                { key: 'canViewInvoices', label: 'Clients can view their invoices' },
                                { key: 'canMessageAdmin', label: 'Clients can message administrators' }
                            ].map((perm) => (
                                <div key={perm.key} className="flex items-center gap-3 text-sm text-gray-300">
                                    <input type="checkbox" checked={!!appSettings.clientPermissions?.[perm.key]}
                                        onChange={e => setAppSettings({
                                            ...appSettings,
                                            clientPermissions: { ...(appSettings.clientPermissions || {}), [perm.key]: e.target.checked }
                                        })}
                                        className="w-4 h-4 rounded border-dark-600 bg-dark-900 text-primary-500 focus:ring-primary-500/50" />
                                    <label>{perm.label}</label>
                                </div>
                            ))}
                        </div>

                        {/* Employee Permissions */}
                        <div className="space-y-3 border-t border-dark-700/50 pt-4">
                            <h4 className="text-white font-medium text-sm">Employee Dashboard Permissions</h4>
                            {[
                                { key: 'canViewAllProjects', label: 'Employees can view ALL projects (not just assigned)' },
                                { key: 'canUpdateTasks', label: 'Employees can update task status and progress' },
                                { key: 'canAssignTasks', label: 'Employees can assign tasks to others' }
                            ].map((perm) => (
                                <div key={perm.key} className="flex items-center gap-3 text-sm text-gray-300">
                                    <input type="checkbox" checked={!!appSettings.employeePermissions?.[perm.key]}
                                        onChange={e => setAppSettings({
                                            ...appSettings,
                                            employeePermissions: { ...(appSettings.employeePermissions || {}), [perm.key]: e.target.checked }
                                        })}
                                        className="w-4 h-4 rounded border-dark-600 bg-dark-900 text-primary-500 focus:ring-primary-500/50" />
                                    <label>{perm.label}</label>
                                </div>
                            ))}
                        </div>

                        <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-btn-gradient shadow-glow-primary hover:shadow-glow-pink text-white text-sm font-medium rounded-xl transition-all">
                            <Save size={15} /> Save Application Settings
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
