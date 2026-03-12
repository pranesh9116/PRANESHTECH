import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RENav from './RENav';

export default function REProfile() {
  const [tab, setTab] = useState('saved');
  const saved = [
    { title: '4 BHK Villa, Whitefield', price: '₹2.8 Cr', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300&q=80' },
    { title: '2 BHK Flat, Indiranagar', price: '₹85 L', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=300&q=80' },
  ];
  return (
    <div style={{ background: '#060c17', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <RENav />
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px 80px' }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(96,165,250,0.2)', borderRadius: 16, padding: '22px 24px', marginBottom: 28 }}>
          <div style={{ width: 52, height: 52, background: 'linear-gradient(135deg,#60a5fa,#6366f1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#fff', fontSize: 20, flexShrink: 0 }}>A</div>
          <div><h2 style={{ fontSize: 18, fontWeight: 800 }}>Anjali Mehta</h2><p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 3 }}>anjali.m@email.com · Member since 2023</p></div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 6 }}>
          {['saved','searches','enquiries'].map(t => <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '9px 0', background: tab === t ? 'rgba(96,165,250,0.2)' : 'transparent', border: tab === t ? '1px solid rgba(96,165,250,0.4)' : '1px solid transparent', borderRadius: 8, color: tab === t ? '#60a5fa' : 'rgba(255,255,255,0.5)', fontWeight: tab === t ? 700 : 400, fontSize: 14, cursor: 'pointer', textTransform: 'capitalize' }}>{t}</button>)}
        </div>
        {tab === 'saved' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {saved.map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, overflow: 'hidden' }}>
                <img src={s.img} alt={s.title} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                <div style={{ padding: '12px 14px 16px' }}>
                  <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{s.title}</h4>
                  <p style={{ fontSize: 14, fontWeight: 800, color: '#60a5fa' }}>{s.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === 'searches' && <div style={{ textAlign: 'center', padding: '56px', color: 'rgba(255,255,255,0.35)' }}>🔍 No saved searches yet.</div>}
        {tab === 'enquiries' && <div style={{ textAlign: 'center', padding: '56px', color: 'rgba(255,255,255,0.35)' }}>📩 No enquiries sent yet.</div>}
      </div>
    </div>
  );
}
