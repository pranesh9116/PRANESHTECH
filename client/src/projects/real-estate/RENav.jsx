import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { label: 'Buy', path: '/real-estate/re-buy' },
  { label: 'Rent', path: '/real-estate/re-rent' },
  { label: 'Sell', path: '/real-estate/re-sell' },
  { label: 'Property Details', path: '/real-estate/re-property' },
  { label: 'Mortgage', path: '/real-estate/re-mortgage' },
  { label: 'My Account', path: '/real-estate/re-profile' },
];

export default function RENav() {
  const { pathname } = useLocation();
  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 200, background: 'rgba(6,12,23,0.94)', backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(96,165,250,0.2)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', gap: 0 }}>
          <Link to="/real-estate" style={{ fontSize: 20, fontWeight: 900, color: '#60a5fa', textDecoration: 'none', marginRight: 28, flexShrink: 0, letterSpacing: '-0.02em' }}>NestFind</Link>
          <div style={{ display: 'flex', gap: 2, flex: 1 }}>
            {LINKS.map(l => {
              const active = pathname === l.path;
              return (
                <Link key={l.path} to={l.path} style={{ textDecoration: 'none', padding: '5px 11px', borderRadius: 8, fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#60a5fa' : 'rgba(255,255,255,0.6)', background: active ? 'rgba(96,165,250,0.1)' : 'transparent', border: `1px solid ${active ? 'rgba(96,165,250,0.35)' : 'transparent'}`, transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{l.label}</Link>
              );
            })}
          </div>
        </div>
      </nav>
      <div style={{ background: 'rgba(96,165,250,0.05)', borderBottom: '1px solid rgba(96,165,250,0.1)', padding: '6px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          <Link to="/real-estate" style={{ textDecoration: 'none', color: '#60a5fa', fontWeight: 600 }}>NestFind</Link>
          {pathname !== '/real-estate' && <><span>›</span><span style={{ color: 'rgba(255,255,255,0.55)' }}>{LINKS.find(l => pathname === l.path)?.label || 'Page'}</span></>}
        </div>
      </div>
    </>
  );
}
