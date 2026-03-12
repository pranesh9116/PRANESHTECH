import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RstNav from './RstNav';

const ITEMS = [
  { name: 'Punjabi Chicken Curry', price: 380, img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80', veg: false },
  { name: 'Dal Makhani Black', price: 310, img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&q=80', veg: true },
  { name: 'Paneer Tikka', price: 295, img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80', veg: true },
  { name: 'Gulab Jamun Sundae', price: 195, img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&q=80', veg: true },
];

export default function RstOrdering() {
  const [cart, setCart] = useState({});
  const [placed, setPlaced] = useState(false);
  const addItem = (name, price) => setCart(c => ({ ...c, [name]: { qty: (c[name]?.qty || 0) + 1, price } }));
  const removeItem = name => setCart(c => { const n = { ...c }; if (n[name]?.qty > 1) n[name].qty--; else delete n[name]; return n; });
  const total = Object.values(cart).reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount = Object.values(cart).reduce((s, i) => s + i.qty, 0);

  return (
    <div style={{ background: '#0c0800', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <RstNav />
      {placed ? (
        <div style={{ textAlign: 'center', padding: '80px 24px' }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>🛵</div>
          <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 10 }}>Order Placed!</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 28 }}>Estimated delivery: 30–40 minutes. Total: ₹{total}</p>
          <Link to="/restaurant" style={{ display: 'inline-block', background: '#f59e0b', borderRadius: 12, padding: '13px 32px', fontWeight: 800, color: '#000' }}>Back to Ember & Oak</Link>
        </div>
      ) : (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 24px 80px', display: 'grid', gridTemplateColumns: '1fr 300px', gap: 30 }}>
          <div>
            <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 24 }}>Order Online</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {ITEMS.map((it, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '14px', display: 'flex', gap: 14, alignItems: 'center' }}>
                  <img src={it.img} alt={it.name} style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 10 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <span style={{ width: 12, height: 12, borderRadius: '50%', background: it.veg ? '#22c55e' : '#ef4444', display: 'inline-block' }} />
                      <h4 style={{ fontSize: 14, fontWeight: 700 }}>{it.name}</h4>
                    </div>
                    <span style={{ fontWeight: 800, color: '#f59e0b' }}>₹{it.price}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button onClick={() => removeItem(it.name)} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 6, width: 28, height: 28, color: '#fff', fontSize: 16, cursor: 'pointer' }}>−</button>
                    <span style={{ minWidth: 20, textAlign: 'center', fontWeight: 700 }}>{cart[it.name]?.qty || 0}</span>
                    <button onClick={() => addItem(it.name, it.price)} style={{ background: 'rgba(34,197,94,0.2)', border: 'none', borderRadius: 6, width: 28, height: 28, color: '#22c55e', fontSize: 16, cursor: 'pointer' }}>+</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ height: 'fit-content', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 18, padding: '22px' }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 16 }}>Your Order</h3>
            {Object.keys(cart).length === 0 ? <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 14 }}>No items yet</p> : Object.entries(cart).map(([name, { qty, price }]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                <span style={{ color: 'rgba(255,255,255,0.65)' }}>{name} ×{qty}</span>
                <span style={{ fontWeight: 700 }}>₹{price * qty}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 14, marginTop: 10, display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 15 }}>
              <span>Total</span><span style={{ color: '#22c55e' }}>₹{total}</span>
            </div>
            <button onClick={() => total > 0 && setPlaced(true)} disabled={total === 0} style={{ width: '100%', background: total > 0 ? 'linear-gradient(135deg,#22c55e,#16a34a)' : 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 12, padding: '12px 0', color: total > 0 ? '#fff' : 'rgba(255,255,255,0.3)', fontWeight: 800, fontSize: 15, cursor: total > 0 ? 'pointer' : 'not-allowed', marginTop: 16 }}>Place Order</button>
          </div>
        </div>
      )}
    </div>
  );
}
