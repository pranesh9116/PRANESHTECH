import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RENav from './RENav';

export default function RESell() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ address: '', type: 'Apartment', beds: '3', area: '', price: '' });
  const upd = k => e => setForm({ ...form, [k]: e.target.value });
  const iStyle = { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 15, outline: 'none', fontFamily: 'inherit' };

  return (
    <div style={{ background: '#060c17', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <RENav />
      <div style={{ maxWidth: 660, margin: '0 auto', padding: '56px 24px 80px' }}>
        <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>List Your Property</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 36 }}>Get your property in front of thousands of genuine buyers in minutes.</p>
        {/* Step indicator */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 36 }}>
          {['Property Info','Pricing & Photos','Review'].map((s, i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: i + 1 <= step ? '#fbbf24' : 'rgba(255,255,255,0.1)', border: `2px solid ${i + 1 <= step ? '#fbbf24' : 'rgba(255,255,255,0.15)'}`, margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: i + 1 <= step ? '#000' : 'rgba(255,255,255,0.4)' }}>{i + 1}</div>
              <p style={{ fontSize: 12, color: i + 1 === step ? '#fbbf24' : 'rgba(255,255,255,0.35)' }}>{s}</p>
            </div>
          ))}
        </div>
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input style={iStyle} placeholder="Full property address" value={form.address} onChange={upd('address')} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <select style={{ ...iStyle, background: 'rgba(255,255,255,0.07)' }} value={form.type} onChange={upd('type')}>
                {['Apartment','Villa','Row House','Plot','Office'].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select style={{ ...iStyle, background: 'rgba(255,255,255,0.07)' }} value={form.beds} onChange={upd('beds')}>
                {['1','2','3','4','5','6+'].map(b => <option key={b} value={b}>{b} BHK</option>)}
              </select>
            </div>
            <input style={iStyle} placeholder="Built-up area (sq.ft)" value={form.area} onChange={upd('area')} />
            <button onClick={() => setStep(2)} style={{ background: 'linear-gradient(135deg,#fbbf24,#d97706)', border: 'none', borderRadius: 12, padding: '14px 0', color: '#000', fontWeight: 800, fontSize: 15, cursor: 'pointer', marginTop: 8 }}>Continue →</button>
          </div>
        )}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input style={iStyle} placeholder="Your asking price (₹)" value={form.price} onChange={upd('price')} />
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '2px dashed rgba(255,255,255,0.15)', borderRadius: 14, padding: '40px', textAlign: 'center', color: 'rgba(255,255,255,0.35)', fontSize: 15, cursor: 'pointer' }}>📸 Click to upload photos (max 20)</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setStep(1)} style={{ flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, padding: '13px 0', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>← Back</button>
              <button onClick={() => setStep(3)} style={{ flex: 2, background: 'linear-gradient(135deg,#fbbf24,#d97706)', border: 'none', borderRadius: 12, padding: '13px 0', color: '#000', fontWeight: 800, fontSize: 15, cursor: 'pointer' }}>Continue →</button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, marginBottom: 10 }}>Your listing is ready!</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, marginBottom: 28 }}>Our team will review and publish it within 2 hours.</p>
            <Link to="/real-estate" style={{ display: 'inline-block', background: '#60a5fa', borderRadius: 12, padding: '13px 32px', fontWeight: 800, fontSize: 15, color: '#000' }}>Back to NestFind</Link>
          </div>
        )}
      </div>
    </div>
  );
}
