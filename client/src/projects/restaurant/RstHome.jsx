import React from 'react';
import { Link } from 'react-router-dom';
import RstNav from './RstNav';

const DISHES = [
  { name: 'Ember-Roasted Lamb Raan', desc: '36-spice slow roast, served with saffron rice', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80' },
  { name: 'Dal Makhani Black', desc: '14-hour wood-slow lentils, charred butter cream', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80' },
];

export default function RstHome() {
  return (
    <div style={{ background: '#080500', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <RstNav />
      {/* Hero */}
      <div style={{ position: 'relative', height: 550, overflow: 'hidden' }}>
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80" alt="Ember & Oak" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .45 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(8,5,0,0.95) 0%,transparent 60%)' }} />
        <div style={{ position: 'absolute', bottom: 64, left: 0, right: 0, textAlign: 'center', padding: 24 }}>
          <span style={{ display: 'inline-block', background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.4)', borderRadius: 20, padding: '4px 18px', fontSize: 12, color: '#f59e0b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 18 }}>🔥 Fire-Cooked Cuisine</span>
          <h1 style={{ fontSize: 'clamp(32px,6vw,68px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 18 }}>Ember & Oak</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, maxWidth: 460, margin: '0 auto 32px', lineHeight: 1.65 }}>A culinary journey through India's wood-fire traditions in a setting of quiet luxury.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
            <Link to="/restaurant/rst-menu" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)', borderRadius: 12, padding: '13px 32px', fontWeight: 800, color: '#000', fontSize: 15 }}>Explore Menu</Link>
            <Link to="/restaurant/rst-reservations" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 12, padding: '13px 32px', fontWeight: 700, color: '#fff', fontSize: 15 }}>Reserve Table</Link>
          </div>
        </div>
      </div>
      {/* Signature dishes */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '56px 24px 80px' }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 28, letterSpacing: '-0.02em' }}>Signature Dishes</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 22 }}>
          {DISHES.map((d, i) => (
            <div key={i} style={{ borderRadius: 16, overflow: 'hidden', position: 'relative', height: 260 }}>
              <img src={d.img} alt={d.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .75 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.85) 0%,transparent 55%)' }} />
              <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>{d.name}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
