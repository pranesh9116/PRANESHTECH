import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BeautyNav from './BeautyNav';

export default function BeautyHomePage() {
  const [hov, setHov] = useState(null);
  const collections = [
    { name: 'Skincare', slug: 'skincare', img: 'https://images.unsplash.com/photo-1570194065650-d99fb4b38c49?w=500&q=80', desc: 'Glow from within' },
    { name: 'Makeup', slug: 'makeup', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&q=80', desc: 'Bold & beautiful' },
    { name: 'Fragrance', slug: 'fragrance', img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=500&q=80', desc: 'Your signature scent' },
  ];
  return (
    <div style={{ background: '#0f0609', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <BeautyNav />
      {/* Hero */}
      <div style={{ position: 'relative', height: 520, overflow: 'hidden', background: '#1a0a14' }}>
        <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&q=80" alt="Beauty" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .45 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24 }}>
          <span style={{ display: 'inline-block', background: 'rgba(244,63,94,0.2)', border: '1px solid rgba(244,63,94,0.5)', borderRadius: 20, padding: '4px 18px', fontSize: 12, color: '#f43f5e', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 20 }}>New Season Collection</span>
          <h1 style={{ fontSize: 'clamp(32px,6vw,64px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 18 }}>Beauty Redefined</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, maxWidth: 420, lineHeight: 1.65, marginBottom: 32 }}>Luxurious skincare, bold makeup and signature fragrances crafted for the modern you.</p>
          <Link to="/beauty-website/skincare" style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)', border: 'none', borderRadius: 10, padding: '13px 32px', color: '#fff', fontWeight: 800, fontSize: 15, display: 'inline-block' }}>Shop Now</Link>
        </div>
      </div>
      {/* Collections */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 24px 80px' }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 28, letterSpacing: '-0.02em' }}>Shop By Collection</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {collections.map((c, i) => (
            <Link key={c.slug} to={`/beauty-website/${c.slug}`} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ borderRadius: 16, overflow: 'hidden', position: 'relative', height: 280, border: `1px solid ${hov === i ? 'rgba(244,63,94,0.5)' : 'rgba(255,255,255,0.08)'}`, transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none' }}>
                <img src={c.img} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .75, transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.8) 0%,transparent 60%)' }} />
                <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 800 }}>{c.name}</h3>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{c.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
