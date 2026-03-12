import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { label: 'Home', path: '/hospital-website/hosp-home' },
  { label: 'Services', path: '/hospital-website/hosp-services' },
  { label: 'Find Care', path: '/hospital-website/hosp-findcare' },
  { label: 'Patient Portal', path: '/hospital-website/hosp-portal' },
  { label: 'Reports', path: '/hospital-website/hosp-reports' },
  { label: 'Locations', path: '/hospital-website/hosp-locations' },
];

export default function HospNav() {
  const { pathname } = useLocation();
  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 200, background: 'rgba(6,13,26,0.94)', backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(56,189,248,0.2)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', gap: 0 }}>
          <Link to="/hospital-website" style={{ fontSize: 18, fontWeight: 900, color: '#38bdf8', textDecoration: 'none', marginRight: 24, flexShrink: 0, letterSpacing: '-0.02em' }}>CarePoint Medical</Link>
          <div style={{ display: 'flex', gap: 2, flex: 1 }}>
            {LINKS.map(l => {
              const active = pathname === l.path;
              return (
                <Link key={l.path} to={l.path} style={{ textDecoration: 'none', padding: '5px 11px', borderRadius: 8, fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#38bdf8' : 'rgba(255,255,255,0.6)', background: active ? 'rgba(56,189,248,0.1)' : 'transparent', border: `1px solid ${active ? 'rgba(56,189,248,0.35)' : 'transparent'}`, transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{l.label}</Link>
              );
            })}
          </div>
          <div style={{ background: '#ef4444', borderRadius: 8, padding: '7px 14px', fontWeight: 700, fontSize: 12, cursor: 'pointer', flexShrink: 0, color: '#fff' }}>🚑 1800-CARE</div>
        </div>
      </nav>
      <div style={{ background: 'rgba(56,189,248,0.05)', borderBottom: '1px solid rgba(56,189,248,0.1)', padding: '6px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          <Link to="/hospital-website" style={{ textDecoration: 'none', color: '#38bdf8', fontWeight: 600 }}>CarePoint</Link>
          {pathname !== '/hospital-website' && <><span>›</span><span style={{ color: 'rgba(255,255,255,0.55)' }}>{LINKS.find(l => pathname === l.path)?.label || 'Page'}</span></>}
        </div>
      </div>
    </>
  );
}
