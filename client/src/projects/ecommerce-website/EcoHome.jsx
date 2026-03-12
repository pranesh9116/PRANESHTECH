import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EcoNav from './EcoNav';

export default function EcoHome() {
  const cats = [{ name: 'Clothing', emoji: '👗', slug: 'eco-clothing', color: '#ec4899' }, { name: 'Electronics', emoji: '📱', slug: 'eco-electronics', color: '#f59e0b' }, { name: 'Dry Fruits', emoji: '🥜', slug: 'eco-dryfruits', color: '#84cc16' }, { name: 'All Products', emoji: '🛍️', slug: 'eco-products', color: '#6366f1' }];
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background: '#00091f', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <EcoNav />
      {/* Hero banner */}
      <div style={{ position: 'relative', height: 400, overflow: 'hidden', background: '#000d26' }}>
        <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&q=80" alt="ShopNest" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .35 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24 }}>
          <span style={{ display: 'inline-block', background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.5)', borderRadius: 20, padding: '4px 18px', fontSize: 12, color: '#60a5fa', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 18 }}>🎉 Mega Sale — Up to 60% Off</span>
          <h1 style={{ fontSize: 'clamp(28px,5vw,56px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 16 }}>Everything You Need,<br />All In One Place</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, marginBottom: 28 }}>Fashion · Electronics · Groceries · Beauty</p>
          <Link to="/ecommerce-website/eco-products" style={{ background: 'linear-gradient(135deg,#3b82f6,#6366f1)', border: 'none', borderRadius: 12, padding: '13px 36px', color: '#fff', fontWeight: 800, fontSize: 15, display: 'inline-block' }}>Shop Now</Link>
        </div>
      </div>
      {/* Categories */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '52px 24px 80px' }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 24, letterSpacing: '-0.02em' }}>Shop by Category</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          {cats.map((c, i) => (
            <Link key={c.slug} to={`/ecommerce-website/${c.slug}`} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ background: `${c.color}15`, border: `1.5px solid ${hov === i ? c.color : `${c.color}30`}`, borderRadius: 16, padding: '28px 20px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none', boxShadow: hov === i ? `0 14px 36px ${c.color}20` : 'none' }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{c.emoji}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: c.color }}>{c.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
