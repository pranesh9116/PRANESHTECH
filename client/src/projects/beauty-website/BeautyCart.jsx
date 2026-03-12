import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BeautyNav from './BeautyNav';

const ITEMS = [
  { name: 'Vitamin C Brightening Serum', price: 1299, qty: 1, img: 'https://images.unsplash.com/photo-1570194065650-d99fb4b38c49?w=150&q=80' },
  { name: 'Velvet Matte Lipstick – Ruby Red', price: 649, qty: 2, img: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2c70?w=150&q=80' },
];

export default function BeautyCart() {
  const [items, setItems] = useState(ITEMS);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal - discount;

  const applyCoupon = () => { if (coupon.toUpperCase() === 'LUXE20') setDiscount(Math.round(subtotal * 0.2)); };
  const updateQty = (idx, delta) => setItems(prev => prev.map((it, i) => i === idx ? { ...it, qty: Math.max(0, it.qty + delta) } : it).filter(it => it.qty > 0));

  return (
    <div style={{ background: '#0f0609', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <BeautyNav />
      <div style={{ maxWidth: 920, margin: '0 auto', padding: '48px 24px 80px', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 30 }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Your Cart ({items.length} items)</h2>
          {items.map((it, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '16px', marginBottom: 14, alignItems: 'center' }}>
              <img src={it.img} alt={it.name} style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 10, background: '#1a0d10' }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{it.name}</h4>
                <span style={{ fontSize: 15, fontWeight: 800, color: '#f43f5e' }}>₹{it.price}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <button onClick={() => updateQty(i, -1)} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 6, width: 28, height: 28, color: '#fff', fontSize: 16, cursor: 'pointer' }}>−</button>
                <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{it.qty}</span>
                <button onClick={() => updateQty(i, 1)} style={{ background: 'rgba(244,63,94,0.2)', border: 'none', borderRadius: 6, width: 28, height: 28, color: '#f43f5e', fontSize: 16, cursor: 'pointer' }}>+</button>
              </div>
              <span style={{ fontWeight: 800, color: '#fff', minWidth: 70, textAlign: 'right' }}>₹{it.price * it.qty}</span>
            </div>
          ))}
        </div>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(244,63,94,0.2)', borderRadius: 18, padding: 24, height: 'fit-content' }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20 }}>Order Summary</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14, color: 'rgba(255,255,255,0.6)' }}><span>Subtotal</span><span>₹{subtotal}</span></div>
          {discount > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14, color: '#10b981' }}><span>Discount (LUXE20)</span><span>−₹{discount}</span></div>}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, fontSize: 14, color: 'rgba(255,255,255,0.6)' }}><span>Shipping</span><span style={{ color: '#10b981' }}>Free</span></div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16, marginBottom: 20, display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 17 }}><span>Total</span><span style={{ color: '#f43f5e' }}>₹{total}</span></div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <input value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Coupon code" style={{ flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, padding: '9px 12px', color: '#fff', fontSize: 13, outline: 'none' }} />
            <button onClick={applyCoupon} style={{ background: 'rgba(244,63,94,0.2)', border: '1px solid rgba(244,63,94,0.4)', borderRadius: 8, padding: '9px 14px', color: '#f43f5e', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Apply</button>
          </div>
          <button style={{ width: '100%', background: 'linear-gradient(135deg,#f43f5e,#e11d48)', border: 'none', borderRadius: 10, padding: '13px 0', color: '#fff', fontSize: 15, fontWeight: 800, cursor: 'pointer' }}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}
