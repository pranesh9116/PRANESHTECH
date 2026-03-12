import React from 'react';
import { HardDrive, FileText, Image, Code, Archive } from 'lucide-react';

const fileCategories = [
    { label: 'Documents', icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20', count: 0 },
    { label: 'Design Assets', icon: Image, color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20', count: 0 },
    { label: 'Source Code', icon: Code, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20', count: 0 },
    { label: 'Archives', icon: Archive, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', count: 0 },
];

export default function FilesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-white">File Manager</h2>
                <p className="text-gray-500 text-sm mt-1">Global asset library for your projects</p>
            </div>

            {/* Storage Stats */}
            <div className="bg-dark-800 border border-dark-700/50 shadow-card rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 rounded-full blur-[40px]" />
                <div className="flex items-center gap-4 mb-5 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-btn-gradient flex items-center justify-center shadow-glow-primary">
                        <HardDrive size={20} className="text-white" />
                    </div>
                    <div>
                        <p className="text-white font-semibold">Workspace Storage</p>
                        <p className="text-gray-500 text-sm">Shared project files &amp; assets</p>
                    </div>
                </div>
                <div className="h-2 bg-dark-600 rounded-full overflow-hidden mb-3 relative z-10">
                    <div className="h-full w-[35%] bg-btn-gradient rounded-full" />
                </div>
                <p className="text-xs text-gray-500 relative z-10">3.5 GB used of 10 GB</p>
            </div>

            {/* Categories */}
            <div className="grid grid-cols-2 gap-4">
                {fileCategories.map(cat => (
                    <div key={cat.label} className={`p-5 rounded-xl border ${cat.bg} cursor-pointer hover:scale-[1.02] transition-transform`}>
                        <cat.icon size={22} className={`${cat.color} mb-3`} />
                        <p className="text-white font-semibold text-sm">{cat.label}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{cat.count} files</p>
                    </div>
                ))}
            </div>

            <div className="text-center py-16 bg-dark-800/60 border border-dark-700/50 rounded-2xl border-dashed">
                <HardDrive size={40} className="mx-auto mb-3 text-gray-600" />
                <p className="text-gray-400 font-semibold">No files uploaded yet</p>
                <p className="text-gray-600 text-sm mt-1">Files from your project assignments will appear here.</p>
            </div>
        </div>
    );
}
