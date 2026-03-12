import React from 'react';
import { Link } from 'react-router-dom';
import HospNav from './HospNav';

const REPORTS = [
  { name: 'Complete Blood Count (CBC)', date: 'Mar 10, 2026', lab: 'CarePoint Central Lab', status: 'Normal', type: 'Blood' },
  { name: 'Lipid Profile', date: 'Mar 10, 2026', lab: 'CarePoint Central Lab', status: 'Borderline', type: 'Blood' },
  { name: 'Chest X-Ray', date: 'Feb 28, 2026', lab: 'Radiology Dept.', status: 'Normal', type: 'Imaging' },
  { name: 'HbA1c (Glycated Haemoglobin)', date: 'Feb 20, 2026', lab: 'CarePoint Central Lab', status: 'High', type: 'Blood' },
];

export default function HospReports() {
  return (
    <div style={{ background: '#060d1a', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <HospNav />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Lab & Imaging Reports</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 36 }}>All results are reviewed by your assigned doctor before being released.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {REPORTS.map((r, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '20px 22px', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 44, height: 44, background: r.type === 'Blood' ? 'rgba(239,68,68,0.15)' : 'rgba(99,102,241,0.15)', border: `1px solid ${r.type === 'Blood' ? 'rgba(239,68,68,0.3)' : 'rgba(99,102,241,0.3)'}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{r.type === 'Blood' ? '🩸' : '🩻'}</div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{r.name}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{r.lab} · {r.date}</p>
              </div>
              <span style={{ background: r.status === 'Normal' ? 'rgba(16,185,129,0.15)' : r.status === 'High' ? 'rgba(239,68,68,0.15)' : 'rgba(251,191,36,0.15)', border: `1px solid ${r.status === 'Normal' ? 'rgba(16,185,129,0.4)' : r.status === 'High' ? 'rgba(239,68,68,0.4)' : 'rgba(251,191,36,0.4)'}`, borderRadius: 7, padding: '4px 14px', fontSize: 12, fontWeight: 700, color: r.status === 'Normal' ? '#10b981' : r.status === 'High' ? '#ef4444' : '#fbbf24' }}>{r.status}</span>
              <button style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: 7, padding: '7px 14px', color: '#38bdf8', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Download PDF</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
