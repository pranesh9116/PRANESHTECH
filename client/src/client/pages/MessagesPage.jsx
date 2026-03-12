import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Plus, Search, Paperclip, Smile, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

function timeSince(date) {
    const diff = Date.now() - new Date(date).getTime();
    if (diff < 60000) return 'just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export default function MessagesPage() {
    const { user } = useAuth();
    const [threads, setThreads] = useState([]);
    const [active, setActive] = useState(null);
    const [loading, setLoading] = useState(true);
    const [text, setText] = useState('');
    const [sending, setSending] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [newSubject, setNewSubject] = useState('');
    const [newText, setNewText] = useState('');
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        api.get('/client/messages')
            .then(({ data }) => {
                setThreads(data.data || []);
                if (data.data?.length) setActive(data.data[0]);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [active?.messages]);

    const openThread = async (thread) => {
        setActive(thread);
        try {
            const { data } = await api.get(`/client/messages/${thread._id}`);
            setActive(data.data);
            setThreads(prev => prev.map(t => t._id === thread._id ? data.data : t));
        } catch (e) { console.error(e); }
    };

    const sendReply = async (e) => {
        e.preventDefault();
        if (!text.trim() || !active) return;
        setSending(true);
        try {
            const { data } = await api.post(`/client/messages/${active._id}/reply`, { text });
            setActive(data.data);
            setThreads(prev => prev.map(t => t._id === active._id ? data.data : t));
            setText('');
        } catch (e) { console.error(e); }
        finally { setSending(false); }
    };

    const startThread = async (e) => {
        e.preventDefault();
        if (!newText.trim()) return;
        setSending(true);
        try {
            const { data } = await api.post('/client/messages', { subject: newSubject || 'New Inquiry', text: newText });
            setThreads(prev => [data.data, ...prev]);
            setActive(data.data);
            setShowNew(false);
            setNewSubject('');
            setNewText('');
        } catch (e) { console.error(e); }
        finally { setSending(false); }
    };

    const filteredThreads = threads.filter(t => {
        const matchFilter = filter === 'All' || (filter === 'Unread' && t.clientUnread > 0) || (filter === 'Archived' && t.isArchived);
        const matchSearch = !search || t.subject.toLowerCase().includes(search.toLowerCase());
        return matchFilter && matchSearch;
    });

    return (
        <div className="h-[calc(100vh-8rem)] flex rounded-2xl overflow-hidden border border-white/5 bg-[#0d0d18]">
            {/* Thread list */}
            <div className="w-72 flex-shrink-0 border-r border-white/5 flex flex-col bg-[#13131f]">
                <div className="px-4 pt-5 pb-4 border-b border-white/5">
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-white font-bold text-lg flex items-center gap-2">
                            <MessageSquare size={18} className="text-indigo-400" /> Messages
                        </h2>
                        <button onClick={() => setShowNew(true)}
                            className="w-8 h-8 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/25 flex items-center justify-center text-indigo-400 transition-all">
                            <Plus size={15} />
                        </button>
                    </div>
                    <div className="relative mb-3">
                        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                        <input value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search conversations..."
                            className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-2 pl-8 pr-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/40" />
                    </div>
                    <div className="flex gap-1">
                        {['All', 'Unread', 'Archived'].map(f => (
                            <button key={f} onClick={() => setFilter(f)}
                                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === f ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/20' : 'text-gray-500 hover:text-gray-300'}`}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-white/5">
                    {loading ? (
                        <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-white/3 rounded-xl animate-pulse" />)}</div>
                    ) : filteredThreads.length === 0 ? (
                        <div className="text-center py-10 text-gray-600 text-sm">No conversations yet</div>
                    ) : filteredThreads.map(t => (
                        <div key={t._id} onClick={() => openThread(t)}
                            className={`px-4 py-4 cursor-pointer transition-all hover:bg-white/3 ${active?._id === t._id ? 'bg-indigo-500/5 border-l-2 border-indigo-500' : ''}`}>
                            <div className="flex items-start gap-3">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">P</div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-0.5">
                                        <p className="text-white text-sm font-semibold truncate">Pranesh Tech</p>
                                        <p className="text-gray-600 text-[10px] flex-shrink-0 ml-2">{timeSince(t.lastMessageAt)}</p>
                                    </div>
                                    <p className="text-gray-500 text-xs truncate">{t.subject}</p>
                                    {t.messages?.length > 0 && (
                                        <p className={`text-[11px] truncate mt-0.5 ${t.clientUnread > 0 ? 'text-indigo-300 font-medium' : 'text-gray-600'}`}>
                                            {t.messages[t.messages.length - 1]?.text}
                                        </p>
                                    )}
                                </div>
                                {t.clientUnread > 0 && (
                                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center">{t.clientUnread}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat area */}
            <div className="flex-1 flex flex-col min-w-0">
                {!active ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <MessageSquare size={48} className="text-gray-700 mb-4" />
                        <p className="text-gray-400 font-semibold">Select a conversation</p>
                        <p className="text-gray-600 text-sm mt-1">Or start a new one</p>
                        <button onClick={() => setShowNew(true)}
                            className="mt-4 px-5 py-2.5 bg-indigo-500/20 text-indigo-300 rounded-xl text-sm font-medium border border-indigo-500/20 hover:bg-indigo-500/30 transition-all">
                            New Conversation
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Chat header */}
                        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm">P</div>
                                <div>
                                    <p className="text-white font-semibold text-sm">Pranesh Tech</p>
                                    <p className="text-emerald-400 text-[11px]">Online</p>
                                </div>
                            </div>
                            <p className="text-gray-600 text-xs">{active.subject}</p>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                            {active.messages?.length === 0 && (
                                <p className="text-gray-600 text-xs text-center">No messages yet. Say hello!</p>
                            )}
                            {active.messages?.map((msg, i) => {
                                const isClient = msg.sender === 'client';
                                return (
                                    <div key={i} className={`flex items-end gap-3 ${isClient ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${isClient ? 'bg-gradient-to-br from-indigo-500 to-violet-600' : 'bg-gray-700'}`}>
                                            {isClient ? (user?.name?.[0] || 'C') : 'P'}
                                        </div>
                                        <div className={`max-w-[65%] ${isClient ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                                            <div className={`px-4 py-3 rounded-2xl text-sm ${isClient ? 'bg-gradient-to-br from-indigo-500 to-violet-600 text-white rounded-br-sm' : 'bg-[#1e1e2e] border border-white/5 text-gray-200 rounded-bl-sm'}`}>
                                                {msg.text}
                                            </div>
                                            <p className="text-gray-600 text-[10px] px-1">{timeSince(msg.createdAt)}</p>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="px-4 py-4 border-t border-white/5">
                            <form onSubmit={sendReply} className="flex items-center gap-3 bg-[#1e1e2e] border border-white/8 rounded-2xl px-4 py-2">
                                <button type="button" className="text-gray-600 hover:text-gray-400 transition-colors"><Paperclip size={18} /></button>
                                <input value={text} onChange={e => setText(e.target.value)}
                                    placeholder="Type your message..."
                                    className="flex-1 bg-transparent text-white text-sm placeholder-gray-600 focus:outline-none py-2" />
                                <button type="button" className="text-gray-600 hover:text-gray-400 transition-colors"><Smile size={18} /></button>
                                <button type="submit" disabled={sending || !text.trim()}
                                    className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 flex items-center justify-center text-white disabled:opacity-40 transition-all">
                                    {sending ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send size={15} />}
                                </button>
                            </form>
                        </div>
                    </>
                )}
            </div>

            {/* New thread modal */}
            {showNew && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                        className="w-full max-w-md bg-[#13131f] border border-white/8 rounded-2xl shadow-2xl overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                            <h3 className="text-white font-bold text-lg">New Conversation</h3>
                            <button onClick={() => setShowNew(false)} className="p-2 text-gray-400 hover:text-white rounded-lg transition-colors"><X size={18} /></button>
                        </div>
                        <form onSubmit={startThread} className="p-6 space-y-4">
                            <div>
                                <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Subject</label>
                                <input value={newSubject} onChange={e => setNewSubject(e.target.value)}
                                    placeholder="e.g. Question about my project"
                                    className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600" />
                            </div>
                            <div>
                                <label className="text-gray-400 text-xs font-semibold mb-1.5 block uppercase tracking-wider">Message</label>
                                <textarea required value={newText} onChange={e => setNewText(e.target.value)} rows={4}
                                    placeholder="Type your message..."
                                    className="w-full bg-[#0d0d18] border border-white/8 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-indigo-500/50 placeholder-gray-600 resize-none" />
                            </div>
                            <button type="submit" disabled={sending}
                                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-400 hover:to-violet-500 text-white font-semibold rounded-xl transition-all disabled:opacity-60">
                                {sending ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
