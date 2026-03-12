import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BeautyNav from './BeautyNav';

export default function BeautyProfile() {
  const [tab, setTab] = useState('orders');
  const orders = [
    { id: '#LB-20451', date: 'Mar 8, 2026', total: '₹2,847', status: 'Delivered', items: 3 },
    { id: '#LB-19882', date: 'Feb 22, 2026', total: '₹1,299', status: 'Delivered', items: 1 },
    { id: '#LB-21103', date: 'Mar 12, 2026', total: '₹3,550', status: 'Processing', items: 4 },
  ];
  return (
    <div style={{ background: '#0f0609', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <BeautyNav />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px 80px' }}>
        {/* Profile header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 36, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(244,63,94,0.2)', borderRadius: 16, padding: '24px 28px' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,#f43f5e,#e11d48)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, flexShrink: 0 }}>P</div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800 }}>Priya Sharma</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginTop: 4 }}>priya.sharma@email.com</p>
          </div>
          <div style={{ marginLeft: 'auto', background: 'rgba(244,63,94,0.12)', border: '1px solid rgba(244,63,94,0.3)', borderRadius: 10, padding: '10px 20px', textAlign: 'center' }}>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Luxe Points</p>
            <p style={{ fontSize: 22, fontWeight: 900, color: '#f43f5e' }}>2,450</p>
          </div>
        </div>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 6 }}>
          {['orders', 'wishlist', 'settings'].map(t => <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '9px 0', background: tab === t ? 'rgba(244,63,94,0.2)' : 'transparent', border: tab === t ? '1px solid rgba(244,63,94,0.4)' : '1px solid transparent', borderRadius: 8, color: tab === t ? '#f43f5e' : 'rgba(255,255,255,0.5)', fontWeight: tab === t ? 700 : 400, fontSize: 14, cursor: 'pointer', textTransform: 'capitalize' }}>{t}</button>)}
        </div>
        {tab === 'orders' && orders.map((o, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '16px 20px', marginBottom: 12 }}>
            <div><p style={{ fontWeight: 700, fontSize: 14 }}>{o.id}</p><p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{o.date} · {o.items} items</p></div>
            <span style={{ background: o.status === 'Delivered' ? 'rgba(16,185,129,0.15)' : 'rgba(251,191,36,0.15)', border: `1px solid ${o.status === 'Delivered' ? 'rgba(16,185,129,0.4)' : 'rgba(251,191,36,0.4)'}`, borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 700, color: o.status === 'Delivered' ? '#10b981' : '#fbbf24' }}>{o.status}</span>
            <span style={{ fontWeight: 800, color: '#f43f5e', fontSize: 15 }}>{o.total}</span>
          </div>
        ))}
        {tab === 'wishlist' && <div style={{ textAlign: 'center', padding: '60px 0', color: 'rgba(255,255,255,0.35)' }}>💝 Your wishlist is empty. <Link to="/beauty-website/skincare" style={{ color: '#f43f5e', fontWeight: 600 }}>Start shopping →</Link></div>}
        {tab === 'settings' && <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '24px' }}><p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Account settings coming soon.</p></div>}
      </div>
    </div>
  );
}
