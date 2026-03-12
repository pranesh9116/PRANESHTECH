import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HospNav from './HospNav';

export default function HospHome() {
  const [search, setSearch] = useState('');
  const quickLinks = [{ icon: '🚑', label: 'Emergency', sub: '24/7 Care' }, { icon: '📅', label: 'Book Appointment', sub: 'Online Booking' }, { icon: '🔬', label: 'Lab Reports', sub: 'View Results' }, { icon: '📍', label: 'Find Hospital', sub: '12 Locations' }];
  const news = [{ title: 'New Cardiac Catheterisation Lab Now Open', date: 'Mar 10, 2026' }, { title: 'CarePoint Ranked #1 in Patient Satisfaction 2025', date: 'Feb 28, 2026' }, { title: 'Free Diabetes Screening Camp This Saturday', date: 'Mar 14, 2026' }];
  return (
    <div style={{ background: '#060d1a', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <HospNav />
      {/* Hero */}
      <div style={{ position: 'relative', height: 440, overflow: 'hidden', background: '#0a1628' }}>
        <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1400&q=80" alt="Hospital" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .3 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
          <span style={{ display: 'inline-block', background: 'rgba(56,189,248,0.15)', border: '1px solid rgba(56,189,248,0.4)', borderRadius: 20, padding: '4px 18px', fontSize: 12, color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>🏥 Trusted Healthcare Since 1985</span>
          <h1 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 16 }}>Your Health, Our Priority</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, maxWidth: 440, lineHeight: 1.65, marginBottom: 28 }}>World-class specialist care with cutting-edge medical technology and compassionate service.</p>
          <div style={{ display: 'flex', gap: 12, background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '10px 10px 10px 18px' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search doctor, department..." style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: 15, outline: 'none', width: 260 }} />
            <button style={{ background: '#38bdf8', border: 'none', borderRadius: 8, padding: '10px 22px', color: '#000', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Search</button>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 56 }}>
          {quickLinks.map((q, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(56,189,248,0.15)', borderRadius: 14, padding: '20px', textAlign: 'center', cursor: 'pointer' }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{q.icon}</div>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{q.label}</h3>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{q.sub}</p>
            </div>
          ))}
        </div>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>Latest News</h2>
        {news.map((n, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '14px 18px', marginBottom: 10, cursor: 'pointer' }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>{n.title}</span>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap', marginLeft: 20 }}>{n.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
