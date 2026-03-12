import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RstNav from './RstNav';

export default function RstContact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', msg: '' });
  const [sent, setSent] = useState(false);
  const upd = k => e => setForm({ ...form, [k]: e.target.value });
  const iStyle = { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none', fontFamily: 'inherit' };
  return (
    <div style={{ background: '#0c0800', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <RstNav />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '52px 24px 80px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        <div>
          <h1 style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 24 }}>Visit Us</h1>
          {[['📍 Address', '14 Vittal Mallya Road, Cubbon Park, Bangalore – 560 001'], ['⏰ Hours', 'Tue–Sun: 12pm–3pm & 6:30pm–11pm'], ['📞 Phone', '+91 80 4500 2200'], ['📧 Email', 'hello@emberoakbangalore.com']].map(([l, v]) => (
            <div key={l} style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 12, color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{l}</p>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>{v}</p>
            </div>
          ))}
          <div style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 14, padding: '20px', marginTop: 10 }}>
            <p style={{ fontSize: 13, color: '#38bdf8', fontWeight: 700, marginBottom: 8 }}>🅿️ Valet Parking Available</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>Complimentary valet for parties of 4 and above. Off-street parking available from 5pm.</p>
          </div>
        </div>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>Send an Enquiry</h2>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: 48, marginBottom: 14 }}>✅</div>
              <h3 style={{ fontWeight: 800, marginBottom: 8 }}>Message Sent!</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input style={iStyle} placeholder="Name" value={form.name} onChange={upd('name')} required />
                <input style={iStyle} type="email" placeholder="Email" value={form.email} onChange={upd('email')} required />
              </div>
              <input style={iStyle} placeholder="Subject (e.g. Private Dining)" value={form.subject} onChange={upd('subject')} />
              <textarea style={{ ...iStyle, minHeight: 100, resize: 'vertical' }} placeholder="Your message..." value={form.msg} onChange={upd('msg')} rows={4} required />
              <button type="submit" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)', border: 'none', borderRadius: 12, padding: '13px 0', color: '#000', fontWeight: 800, fontSize: 15, cursor: 'pointer' }}>Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
