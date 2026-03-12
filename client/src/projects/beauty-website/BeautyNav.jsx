import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { label: 'Home', path: '/beauty-website/beauty-home' },
  { label: 'Skincare', path: '/beauty-website/skincare' },
  { label: 'Makeup', path: '/beauty-website/makeup' },
  { label: 'Fragrance', path: '/beauty-website/fragrance' },
  { label: 'Journal', path: '/beauty-website/beauty-journal' },
  { label: 'My Cart', path: '/beauty-website/beauty-cart' },
  { label: 'Profile', path: '/beauty-website/beauty-profile' },
];

export default function BeautyNav() {
  const { pathname } = useLocation();
  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 200, background: 'rgba(15,6,10,0.94)', backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(244,63,94,0.2)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', gap: 0 }}>
          <Link to="/beauty-website" style={{ fontSize: 20, fontWeight: 900, color: '#f43f5e', textDecoration: 'none', marginRight: 28, flexShrink: 0, letterSpacing: '-0.02em' }}>LUXE BEAUTY</Link>
          <div style={{ display: 'flex', gap: 2, flex: 1 }}>
            {LINKS.map(l => {
              const active = pathname === l.path;
              return (
                <Link key={l.path} to={l.path} style={{ textDecoration: 'none', padding: '5px 11px', borderRadius: 8, fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#f43f5e' : 'rgba(255,255,255,0.6)', background: active ? 'rgba(244,63,94,0.1)' : 'transparent', border: `1px solid ${active ? 'rgba(244,63,94,0.35)' : 'transparent'}`, transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{l.label}</Link>
              );
            })}
          </div>
        </div>
      </nav>
      <div style={{ background: 'rgba(244,63,94,0.06)', borderBottom: '1px solid rgba(244,63,94,0.1)', padding: '6px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          <Link to="/beauty-website" style={{ textDecoration: 'none', color: '#f43f5e', fontWeight: 600 }}>Luxe Beauty</Link>
          {pathname !== '/beauty-website' && <><span>›</span><span style={{ color: 'rgba(255,255,255,0.55)' }}>{LINKS.find(l => pathname === l.path)?.label || 'Page'}</span></>}
        </div>
      </div>
    </>
  );
}
