import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EcoNav from './EcoNav';

const PRODUCTS = [
  { name: 'Casual Linen Shirt – Sky Blue', price: 1299, original: 2499, cat: 'Shirts', img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80', rating: 4.5 },
  { name: 'Slim Fit Chinos – Olive', price: 1599, original: 2999, cat: 'Trousers', img: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80', rating: 4.3 },
  { name: 'Floral Summer Dress', price: 1899, original: 3499, cat: 'Dresses', img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80', rating: 4.7 },
  { name: 'Oversized Hoodie – Grey', price: 1499, original: 2799, cat: 'Tops', img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80', rating: 4.6 },
];
const CATS = ['All', 'Shirts', 'Trousers', 'Dresses', 'Tops'];

export default function EcoClothing() {
  const [cat, setCat] = useState('All');
  const [cart, setCart] = useState([]);
  const [hov, setHov] = useState(null);
  const filtered = cat === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
  return (
    <div style={{ background: '#000814', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <EcoNav />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>Clothing</h1>
        <div style={{ display: 'flex', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}>
          {CATS.map(c => <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? 'rgba(236,72,153,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${cat === c ? 'rgba(236,72,153,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '6px 16px', fontSize: 13, color: cat === c ? '#ec4899' : 'rgba(255,255,255,0.55)', cursor: 'pointer', fontWeight: cat === c ? 700 : 400, transition: 'all 0.2s' }}>{c}</button>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 22 }}>
          {filtered.map((p, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? '#ec4899' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, overflow: 'hidden', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 210, overflow: 'hidden' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.05)' : 'scale(1)', opacity: .9 }} />
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{p.name}</h3>
                <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginBottom: 10 }}>
                  <span style={{ fontWeight: 800, color: '#ec4899', fontSize: 15 }}>₹{p.price}</span>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through' }}>₹{p.original}</span>
                  <span style={{ fontSize: 11, color: '#10b981', fontWeight: 700 }}>{Math.round((1 - p.price / p.original) * 100)}% off</span>
                </div>
                <button onClick={() => setCart(c => [...c, p.name])} style={{ width: '100%', background: 'linear-gradient(135deg,#ec4899,#db2777)', border: 'none', borderRadius: 8, padding: '9px 0', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
