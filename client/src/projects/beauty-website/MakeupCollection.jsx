import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BeautyNav from './BeautyNav';

const PRODUCTS = [
  { name: 'Velvet Matte Lipstick – Ruby Red', price: '₹649', img: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2c70?w=400&q=80', badge: 'Best Seller' },
  { name: 'Pro Concealer – Fair Ivory', price: '₹799', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80', badge: null },
  { name: 'Smoky Eye Palette – Midnight', price: '₹1,299', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80', badge: 'New' },
  { name: 'Waterproof Mascara', price: '₹499', img: 'https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=400&q=80', badge: null },
];

export default function MakeupCollection() {
  const [cart, setCart] = useState([]);
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background: '#0f0609', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <BeautyNav />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>Makeup Collection</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 36 }}>Bold palettes, flawless foundation and statement lip colours.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 22 }}>
          {PRODUCTS.map((p, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? 'rgba(244,63,94,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, overflow: 'hidden', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)' }} />
                {p.badge && <span style={{ position: 'absolute', top: 12, left: 12, background: p.badge === 'New' ? '#10b981' : '#f43f5e', borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700 }}>{p.badge}</span>}
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>{p.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, color: '#f43f5e', fontSize: 16 }}>{p.price}</span>
                  <button onClick={() => setCart(c => [...c, p.name])} style={{ background: 'linear-gradient(135deg,#f43f5e,#e11d48)', border: 'none', borderRadius: 7, padding: '7px 12px', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
