import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { label: 'Home', path: '/blog-website/home' },
  { label: 'Lifestyle', path: '/blog-website/lifestyle' },
  { label: 'Blog Post', path: '/blog-website/blog-post' },
  { label: 'Archives', path: '/blog-website/archives' },
  { label: 'Tech Today', path: '/blog-website/tech-today' },
  { label: 'Culture', path: '/blog-website/culture' },
  { label: 'World News', path: '/blog-website/world-news' },
];

export default function BlogNav() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 200, background: 'rgba(10,10,15,0.94)', backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(129,140,248,0.15)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', gap: 0 }}>
          {/* Logo */}
          <Link to="/blog-website" style={{ fontSize: 20, fontWeight: 900, letterSpacing: '-0.03em', background: 'linear-gradient(135deg,#818cf8,#c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none', marginRight: 32, flexShrink: 0 }}>CHRONICLE</Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', gap: 4, flex: 1, flexWrap: 'nowrap', overflow: 'hidden' }}>
            {LINKS.map(l => {
              const active = pathname === l.path || pathname.startsWith(l.path);
              return (
                <Link key={l.path} to={l.path} style={{ textDecoration: 'none', padding: '5px 11px', borderRadius: 8, fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#818cf8' : 'rgba(255,255,255,0.6)', background: active ? 'rgba(129,140,248,0.12)' : 'transparent', border: `1px solid ${active ? 'rgba(129,140,248,0.3)' : 'transparent'}`, transition: 'all 0.2s', whiteSpace: 'nowrap' }}>{l.label}</Link>
              );
            })}
          </div>

          {/* CTA */}
          <Link to="/blog-website/login" style={{ textDecoration: 'none', background: 'linear-gradient(135deg,#818cf8,#c084fc)', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 16px', fontSize: 13, fontWeight: 700, marginLeft: 12, flexShrink: 0 }}>Sign In</Link>
          <button onClick={() => setMobileOpen(!mobileOpen)} style={{ display: 'none', background: 'none', border: 'none', color: '#fff', fontSize: 22, marginLeft: 12, cursor: 'pointer', flexShrink: 0 }}>☰</button>
        </div>
      </nav>

      {/* Bottom breadcrumb strip */}
      <div style={{ background: 'rgba(129,140,248,0.06)', borderBottom: '1px solid rgba(129,140,248,0.1)', padding: '6px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          <Link to="/blog-website" style={{ textDecoration: 'none', color: '#818cf8', fontWeight: 600 }}>Chronicle</Link>
          {pathname !== '/blog-website' && (
            <>
              <span>›</span>
              <span style={{ color: 'rgba(255,255,255,0.55)' }}>
                {LINKS.find(l => pathname.startsWith(l.path))?.label || 'Page'}
              </span>
            </>
          )}
        </div>
      </div>
    </>
  );
}
