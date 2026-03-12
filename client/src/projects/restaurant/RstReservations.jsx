import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RstNav from './RstNav';

export default function RstReservations() {
  const [form, setForm] = useState({ name: '', email: '', date: '', time: '19:00', guests: '2', notes: '' });
  const [done, setDone] = useState(false);
  const upd = k => e => setForm({ ...form, [k]: e.target.value });
  const iStyle = { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none', fontFamily: 'inherit' };
  return (
    <div style={{ background: '#0c0800', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <RstNav />
      <div style={{ maxWidth: 580, margin: '0 auto', padding: '56px 24px 80px' }}>
        {done ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, marginBottom: 10 }}>Table Reserved!</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, marginBottom: 8 }}>We're expecting {form.guests} guest{form.guests !== '1' ? 's' : ''} on {form.date} at {form.time}.</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, marginBottom: 28 }}>A confirmation has been sent to {form.email}.</p>
            <Link to="/restaurant/rst-menu" style={{ display: 'inline-block', background: 'linear-gradient(135deg,#f59e0b,#d97706)', borderRadius: 12, padding: '13px 32px', fontWeight: 800, fontSize: 15, color: '#000' }}>Preview Menu</Link>
          </div>
        ) : (
          <>
            <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Reserve a Table</h1>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 36 }}>Open Tuesday–Sunday, 12:00–15:00 and 18:30–23:00.</p>
            <form onSubmit={e => { e.preventDefault(); setDone(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <input style={iStyle} placeholder="Full name" value={form.name} onChange={upd('name')} required />
                <input style={iStyle} type="email" placeholder="Email" value={form.email} onChange={upd('email')} required />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                <input style={iStyle} type="date" value={form.date} onChange={upd('date')} required />
                <select style={{ ...iStyle, background: 'rgba(255,255,255,0.07)' }} value={form.time} onChange={upd('time')}>
                  {['12:00','12:30','13:00','13:30','14:00','18:30','19:00','19:30','20:00','20:30','21:00'].map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <select style={{ ...iStyle, background: 'rgba(255,255,255,0.07)' }} value={form.guests} onChange={upd('guests')}>
                  {['1','2','3','4','5','6','7','8'].map(g => <option key={g} value={g}>{g} Guest{g !== '1' ? 's' : ''}</option>)}
                </select>
              </div>
              <textarea style={{ ...iStyle, resize: 'vertical', minHeight: 80 }} placeholder="Special requests, dietary requirements..." value={form.notes} onChange={upd('notes')} rows={3} />
              <button type="submit" style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)', border: 'none', borderRadius: 12, padding: '14px 0', color: '#fff', fontWeight: 800, fontSize: 16, cursor: 'pointer', marginTop: 6 }}>Confirm Reservation</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
