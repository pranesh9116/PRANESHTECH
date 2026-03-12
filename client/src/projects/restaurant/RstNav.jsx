import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { label: 'Home', path: '/restaurant/rst-home' },
  { label: 'Menu', path: '/restaurant/rst-menu' },
  { label: 'Reservations', path: '/restaurant/rst-reservations' },
  { label: 'Order Online', path: '/restaurant/rst-ordering' },
  { label: 'Contact', path: '/restaurant/rst-contact' },
  { label: 'Login', path: '/restaurant/rst-login' },
];

export default function RstNav() {
  const { pathname } = useLocation();
  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 200, background: 'rgba(12,8,0,0.94)', backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(245,158,11,0.2)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', gap: 0 }}>
          <Link to="/restaurant" style={{ fontSize: 20, fontWeight: 900, color: '#f59e0b', textDecoration: 'none', marginRight: 24, flexShrink: 0, letterSpacing: '-0.02em' }}>EMBER & OAK</Link>
          <div style={{ display: 'flex', gap: 2, flex: 1 }}>
            {LINKS.map(l => {
              const active = pathname === l.path;
              return (
                <Link key={l.path} to={l.path} style={{ textDecoration: 'none', padding: '5px 11px', borderRadius: 8, fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#f59e0b' : 'rgba(255,255,255,0.6)', background: active ? 'rgba(245,158,11,0.1)' : 'transparent', border: `1px solid ${active ? 'rgba(245,158,11,0.35)' : 'transparent'}`, transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{l.label}</Link>
              );
            })}
          </div>
          <Link to="/restaurant/rst-reservations" style={{ textDecoration: 'none', background: 'linear-gradient(135deg,#f59e0b,#d97706)', borderRadius: 8, padding: '7px 14px', color: '#000', fontWeight: 800, fontSize: 13, flexShrink: 0 }}>Reserve Table</Link>
        </div>
      </nav>
      <div style={{ background: 'rgba(245,158,11,0.05)', borderBottom: '1px solid rgba(245,158,11,0.1)', padding: '6px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          <Link to="/restaurant" style={{ textDecoration: 'none', color: '#f59e0b', fontWeight: 600 }}>Ember & Oak</Link>
          {pathname !== '/restaurant' && <><span>›</span><span style={{ color: 'rgba(255,255,255,0.55)' }}>{LINKS.find(l => pathname === l.path)?.label || 'Page'}</span></>}
        </div>
      </div>
    </>
  );
}
