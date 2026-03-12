import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HospNav from './HospNav';

export default function HospFindCare() {
  const [symptom, setSymptom] = useState('');
  const [results, setResults] = useState(null);
  const SUGGEST = { 'chest pain': { dept: 'Cardiology', doctor: 'Dr. Ramesh Iyer', urgency: 'High', availability: 'Today 3pm' }, 'headache': { dept: 'Neurology', doctor: 'Dr. Priya Nair', urgency: 'Low', availability: 'Tomorrow 10am' }, 'fever': { dept: 'General Medicine', doctor: 'Dr. Arjun Das', urgency: 'Medium', availability: 'Today 5pm' } };
  const search = () => { const r = SUGGEST[symptom.toLowerCase()]; setResults(r || { dept: 'General Medicine', doctor: 'Dr. Arjun Das', urgency: 'Low', availability: 'Today 4pm' }); };
  return (
    <div style={{ background: '#060d1a', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <HospNav />
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '64px 24px 80px', textAlign: 'center' }}>
        <span style={{ fontSize: 12, color: '#06b6d4', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>🔍 Symptom Checker</span>
        <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: '-0.02em', margin: '12px 0 12px' }}>Find the Right Care</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 40, lineHeight: 1.65 }}>Describe your symptoms and we'll match you with the right specialist, instantly.</p>
        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <input value={symptom} onChange={e => setSymptom(e.target.value)} onKeyDown={e => e.key === 'Enter' && search()} placeholder="e.g. chest pain, headache, fever..." style={{ flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, padding: '14px 18px', color: '#fff', fontSize: 15, outline: 'none' }} />
          <button onClick={search} style={{ background: 'linear-gradient(135deg,#38bdf8,#0ea5e9)', border: 'none', borderRadius: 12, padding: '14px 28px', color: '#000', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>Find Care</button>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
          {['chest pain','headache','fever','back pain'].map(s => <button key={s} onClick={() => setSymptom(s)} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, padding: '5px 14px', fontSize: 13, color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>{s}</button>)}
        </div>
        {results && (
          <div style={{ background: 'rgba(56,189,248,0.08)', border: '1.5px solid rgba(56,189,248,0.3)', borderRadius: 18, padding: '28px 32px', textAlign: 'left' }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 18, color: '#38bdf8' }}>Recommended Care</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[['Department', results.dept], ['Recommended Doctor', results.doctor], ['Urgency', results.urgency], ['Next Available', results.availability]].map(([k, v]) => (
                <div key={k} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '12px 16px' }}>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{k}</p>
                  <p style={{ fontSize: 15, fontWeight: 700, color: k === 'Urgency' ? (v === 'High' ? '#ef4444' : v === 'Medium' ? '#f59e0b' : '#10b981') : '#fff' }}>{v}</p>
                </div>
              ))}
            </div>
            <button style={{ marginTop: 20, width: '100%', background: '#38bdf8', border: 'none', borderRadius: 10, padding: '13px 0', color: '#000', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Book Appointment</button>
          </div>
        )}
      </div>
    </div>
  );
}
