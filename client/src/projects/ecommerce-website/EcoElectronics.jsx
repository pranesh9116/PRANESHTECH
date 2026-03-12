import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EcoNav from './EcoNav';

const PRODUCTS = [
  { name: 'Samsung Galaxy S24 Ultra', price: 129999, original: 149999, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80', rating: 4.8, specs: '12GB RAM · 256GB · 200MP' },
  { name: 'MacBook Air M3 13"', price: 114900, original: 124900, img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80', rating: 4.9, specs: '16GB · 512GB SSD · 18hr battery' },
  { name: 'Sony WH-1000XM5', price: 26990, original: 32990, img: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80', rating: 4.7, specs: 'ANC · 30hr · LDAC' },
  { name: 'iPad Pro 11" M4', price: 99900, original: 109900, img: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=400&q=80', rating: 4.8, specs: 'OLED · 256GB · Apple Pencil Pro' },
];

export default function EcoElectronics() {
  const [cart, setCart] = useState([]);
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background: '#000814', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <EcoNav />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>Electronics</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 32 }}>Phones, laptops, audio and more — with genuine specs and real prices.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 22 }}>
          {PRODUCTS.map((p, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? '#f59e0b' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, overflow: 'hidden', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none', boxShadow: hov === i ? '0 16px 40px rgba(245,158,11,0.1)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 190, overflow: 'hidden', background: '#0a1020', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={p.img} alt={p.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)', padding: 12 }} />
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{p.name}</h3>
                <p style={{ fontSize: 12, color: '#f59e0b', marginBottom: 8 }}>{p.specs}</p>
                <div style={{ display: 'flex', gap: 6, alignItems: 'baseline', marginBottom: 12 }}>
                  <span style={{ fontWeight: 800, color: '#f59e0b', fontSize: 15 }}>₹{p.price.toLocaleString()}</span>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through' }}>₹{p.original.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => setCart(c => [...c, p.name])} style={{ flex: 1, background: 'linear-gradient(135deg,#f59e0b,#d97706)', border: 'none', borderRadius: 8, padding: '8px 0', color: '#000', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Add to Cart</button>
                  <button style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, padding: '8px 12px', color: '#fff', fontSize: 14, cursor: 'pointer' }}>💛</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
