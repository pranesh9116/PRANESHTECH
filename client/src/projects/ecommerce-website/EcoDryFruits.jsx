import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EcoNav from './EcoNav';

const ITEMS = [
  { name: 'Premium Cashews (500g)', price: 699, weight: '500g', img: 'https://images.unsplash.com/photo-1563208721-5d7057f41017?w=400&q=80', badge: 'Organic' },
  { name: 'California Almonds (1kg)', price: 999, weight: '1kg', img: 'https://images.unsplash.com/photo-1574570173583-e0f0a25c1a8a?w=400&q=80', badge: null },
  { name: 'Pistachio Mix (250g)', price: 549, weight: '250g', img: 'https://images.unsplash.com/photo-1597359693776-4e14aca5b875?w=400&q=80', badge: 'Best Seller' },
  { name: 'Medjool Dates (500g)', price: 799, weight: '500g', img: 'https://images.unsplash.com/photo-1617843524778-8a61e86a6f82?w=400&q=80', badge: null },
];

export default function EcoDryFruits() {
  const [cart, setCart] = useState([]);
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background: '#0a0f00', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <EcoNav />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Dry Fruits & Nuts</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 36 }}>Premium quality nuts, seeds and dried fruits — sourced directly from farms.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 22 }}>
          {ITEMS.map((p, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: `1.5px solid ${hov === i ? '#84cc16' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, overflow: 'hidden', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none', boxShadow: hov === i ? '0 14px 36px rgba(132,204,22,0.1)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.05)' : 'scale(1)', opacity: .9 }} />
                {p.badge && <span style={{ position: 'absolute', top: 12, left: 12, background: p.badge === 'Organic' ? '#84cc16' : '#f59e0b', borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700, color: '#000' }}>{p.badge}</span>}
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{p.name}</h3>
                <p style={{ fontSize: 12, color: '#84cc16', marginBottom: 10 }}>Pack: {p.weight}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, color: '#84cc16', fontSize: 16 }}>₹{p.price}</span>
                  <button onClick={() => setCart(c => [...c, p.name])} style={{ background: 'linear-gradient(135deg,#84cc16,#65a30d)', border: 'none', borderRadius: 8, padding: '7px 12px', color: '#000', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
