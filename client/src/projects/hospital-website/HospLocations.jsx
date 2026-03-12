import React from 'react';
import { Link } from 'react-router-dom';
import HospNav from './HospNav';

const LOCATIONS = [
  { name: 'CarePoint Central', address: 'MG Road, Bangalore – 560001', phone: '+91 80 4000 1111', emergency: true, departments: 42 },
  { name: 'CarePoint West', address: 'Rajajinagar, Bangalore – 560010', phone: '+91 80 4000 2222', emergency: true, departments: 28 },
  { name: 'CarePoint Whitefield Clinic', address: 'ITPL Main Rd, Whitefield – 560066', phone: '+91 80 4000 3333', emergency: false, departments: 12 },
];

export default function HospLocations() {
  return (
    <div style={{ background: '#060d1a', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <HospNav />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '52px 24px 80px' }}>
        <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Our Locations</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 40 }}>12 hospitals and clinics across Bangalore. Always close to you.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {LOCATIONS.map((l, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '24px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 17, fontWeight: 800 }}>{l.name}</h3>
                  {l.emergency && <span style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', borderRadius: 5, padding: '2px 8px', fontSize: 11, fontWeight: 700, color: '#ef4444' }}>24/7 Emergency</span>}
                </div>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', marginBottom: 6 }}>📍 {l.address}</p>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', marginBottom: 10 }}>📞 {l.phone}</p>
                <span style={{ fontSize: 13, color: '#10b981' }}>🏥 {l.departments} Departments</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                <button style={{ background: 'rgba(56,189,248,0.15)', border: '1px solid rgba(56,189,248,0.4)', borderRadius: 8, padding: '8px 16px', color: '#38bdf8', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Get Directions</button>
                <button style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.4)', borderRadius: 8, padding: '8px 16px', color: '#10b981', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>Book Here</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
