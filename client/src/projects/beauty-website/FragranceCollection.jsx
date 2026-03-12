import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BeautyNav from './BeautyNav';

const PERFS = [
  { name: 'Rose Noir EDP', notes: 'Rose · Oud · Musk', size: '50ml / 100ml', price: '₹3,499', img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80' },
  { name: 'Velvet Amber', notes: 'Vanilla · Amber · Sandalwood', size: '30ml / 75ml', price: '₹2,899', img: 'https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=400&q=80' },
  { name: 'Bloom Sauvage', notes: 'Peony · Jasmine · Cedar', size: '50ml', price: '₹2,499', img: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&q=80' },
  { name: 'Midnight Iris', notes: 'Iris · Violet · Patchouli', size: '100ml', price: '₹4,299', img: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=400&q=80' },
];

export default function FragranceCollection() {
  const [hov, setHov] = useState(null);
  const [cart, setCart] = useState([]);
  return (
    <div style={{ background: '#0d0a04', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <BeautyNav />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>Fragrance Collection</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 36 }}>Handcrafted perfumes with rare, sustainably sourced ingredients.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 24 }}>
          {PERFS.map((p, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: `1.5px solid ${hov === i ? '#f59e0b' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, overflow: 'hidden', transition: 'all 0.25s', transform: hov === i ? 'translateY(-5px)' : 'none', boxShadow: hov === i ? '0 16px 40px rgba(245,158,11,0.12)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 220, overflow: 'hidden', background: '#1a140a' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)', opacity: .85 }} />
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 4 }}>{p.name}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginBottom: 4 }}>{p.notes}</p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginBottom: 12 }}>{p.size}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, color: '#f59e0b', fontSize: 16 }}>{p.price}</span>
                  <button onClick={() => setCart(c => [...c, p.name])} style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)', border: 'none', borderRadius: 7, padding: '7px 12px', color: '#000', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
