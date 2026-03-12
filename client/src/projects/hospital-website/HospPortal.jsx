import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HospNav from './HospNav';

export default function HospPortal() {
  const [tab, setTab] = useState('appointments');
  const apts = [
    { doctor: 'Dr. Ramesh Iyer', dept: 'Cardiology', date: 'Mar 15, 2026', time: '3:00 PM', status: 'Upcoming' },
    { doctor: 'Dr. Priya Nair', dept: 'Neurology', date: 'Mar 8, 2026', time: '10:30 AM', status: 'Completed' },
  ];
  const meds = [
    { name: 'Atorvastatin 40mg', freq: 'Once daily', refill: 'Mar 20, 2026' },
    { name: 'Metformin 500mg', freq: 'Twice daily', refill: 'Apr 2, 2026' },
  ];
  return (
    <div style={{ background: '#060d1a', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <HospNav />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 14, padding: '20px 24px' }}>
          <div style={{ width: 52, height: 52, background: 'linear-gradient(135deg,#38bdf8,#0ea5e9)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, color: '#000' }}>R</div>
          <div><h2 style={{ fontSize: 18, fontWeight: 800 }}>Rahul Verma</h2><p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 3 }}>Patient ID: CP-2024-0045 · Blood Group: O+</p></div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 6 }}>
          {['appointments', 'prescriptions', 'reports'].map(t => <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '9px 0', background: tab === t ? 'rgba(56,189,248,0.2)' : 'transparent', border: tab === t ? '1px solid rgba(56,189,248,0.4)' : '1px solid transparent', borderRadius: 8, color: tab === t ? '#38bdf8' : 'rgba(255,255,255,0.5)', fontWeight: tab === t ? 700 : 400, fontSize: 14, cursor: 'pointer', textTransform: 'capitalize' }}>{t}</button>)}
        </div>
        {tab === 'appointments' && apts.map((a, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '18px 20px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><p style={{ fontWeight: 700, fontSize: 15 }}>{a.doctor}</p><p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 3 }}>{a.dept} · {a.date} at {a.time}</p></div>
            <span style={{ background: a.status === 'Upcoming' ? 'rgba(56,189,248,0.15)' : 'rgba(16,185,129,0.15)', border: `1px solid ${a.status === 'Upcoming' ? 'rgba(56,189,248,0.4)' : 'rgba(16,185,129,0.4)'}`, borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 700, color: a.status === 'Upcoming' ? '#38bdf8' : '#10b981' }}>{a.status}</span>
          </div>
        ))}
        {tab === 'prescriptions' && meds.map((m, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '18px 20px', marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><p style={{ fontWeight: 700, fontSize: 15 }}>{m.name}</p><p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 3 }}>{m.freq}</p></div>
            <span style={{ fontSize: 12, color: '#38bdf8' }}>Refill by {m.refill}</span>
          </div>
        ))}
        {tab === 'reports' && <div style={{ textAlign: 'center', padding: '50px', color: 'rgba(255,255,255,0.35)' }}>📋 No recent reports. <Link to="/hospital-website/hosp-reports" style={{ color: '#38bdf8' }}>View Reports →</Link></div>}
      </div>
    </div>
  );
}
