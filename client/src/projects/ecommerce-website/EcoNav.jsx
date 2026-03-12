import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { label: 'Home', path: '/ecommerce-website/eco-home' },
  { label: 'All Products', path: '/ecommerce-website/eco-products' },
  { label: 'Clothing', path: '/ecommerce-website/eco-clothing' },
  { label: 'Electronics', path: '/ecommerce-website/eco-electronics' },
  { label: 'Dry Fruits', path: '/ecommerce-website/eco-dryfruits' },
  { label: 'Checkout', path: '/ecommerce-website/eco-checkout' },
];

export default function EcoNav() {
  const { pathname } = useLocation();
  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 200, background: 'rgba(0,8,20,0.94)', backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(59,130,246,0.2)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', gap: 0 }}>
          <Link to="/ecommerce-website" style={{ fontSize: 20, fontWeight: 900, color: '#3b82f6', textDecoration: 'none', marginRight: 24, flexShrink: 0, letterSpacing: '-0.02em' }}>ShopNest</Link>
          <div style={{ display: 'flex', gap: 2, flex: 1 }}>
            {LINKS.map(l => {
              const active = pathname === l.path;
              return (
                <Link key={l.path} to={l.path} style={{ textDecoration: 'none', padding: '5px 11px', borderRadius: 8, fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#3b82f6' : 'rgba(255,255,255,0.6)', background: active ? 'rgba(59,130,246,0.1)' : 'transparent', border: `1px solid ${active ? 'rgba(59,130,246,0.35)' : 'transparent'}`, transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{l.label}</Link>
              );
            })}
          </div>
          <Link to="/ecommerce-website/eco-checkout" style={{ textDecoration: 'none', background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.4)', borderRadius: 8, padding: '7px 14px', color: '#3b82f6', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>🛒 Cart</Link>
        </div>
      </nav>
      <div style={{ background: 'rgba(59,130,246,0.05)', borderBottom: '1px solid rgba(59,130,246,0.1)', padding: '6px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          <Link to="/ecommerce-website" style={{ textDecoration: 'none', color: '#3b82f6', fontWeight: 600 }}>ShopNest</Link>
          {pathname !== '/ecommerce-website' && <><span>›</span><span style={{ color: 'rgba(255,255,255,0.55)' }}>{LINKS.find(l => pathname === l.path)?.label || 'Page'}</span></>}
        </div>
      </div>
    </>
  );
}
