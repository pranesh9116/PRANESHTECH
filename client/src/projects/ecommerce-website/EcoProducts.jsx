import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EcoNav from './EcoNav';

const ITEMS = [
  { id: 1, name: 'Samsung Galaxy S24 Ultra', cat: 'Electronics', price: 129999, original: 149999, rating: 4.8, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80', badge: 'Best Seller', brand: 'Samsung', specs: '12GB RAM · 256GB · 200MP Camera · Snapdragon 8 Gen 3', desc: 'The pinnacle of Android flagship design with the S-Pen built in. 200MP quad-camera system, Snapdragon 8 Gen 3, and a titanium frame for unmatched durability.', warranty: '1 Year Samsung India', delivery: 'Free delivery by tomorrow', returnPolicy: '10-day return', inStock: true },
  { id: 2, name: 'Casual Linen Shirt – Sky Blue', cat: 'Clothing', price: 1299, original: 2499, rating: 4.5, img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80', badge: 'Sale', brand: 'Fabindia', specs: 'Sizes: S, M, L, XL, XXL · 100% Linen · Machine Washable', desc: 'Premium 100% linen shirt with pearlescent buttons and a relaxed fit. Perfect for office, brunch or weekend travel.', warranty: 'No warranty', delivery: '3–5 business days', returnPolicy: '30-day return', inStock: true },
  { id: 3, name: 'Premium Cashews (500g)', cat: 'Dry Fruits', price: 699, original: 899, rating: 4.9, img: 'https://images.unsplash.com/photo-1563208721-5d7057f41017?w=400&q=80', badge: 'Organic', brand: 'Nutty Bros', specs: 'W320 Grade · Sun Dried · Vacuum Packed · 500g', desc: 'Farm-sourced W320 cashews — the internationally preferred grade for their large, ivory kernels. Vacuum-sealed for maximum freshness.', warranty: null, delivery: '2–3 days', returnPolicy: '7-day freshness guarantee', inStock: true },
  { id: 4, name: 'Apple MacBook Air M3', cat: 'Electronics', price: 114900, original: 129900, rating: 4.9, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80', badge: 'Premium', brand: 'Apple', specs: 'M3 Chip · 8GB RAM · 256GB SSD · 15-inch Retina · 18hr Battery', desc: 'The world\'s thinnest and lightest 15" laptop. Apple M3 chip delivers desktop-class performance with all-day battery life and zero fan noise.', warranty: '1 Year AppleCare', delivery: 'Free delivery in 2 days', returnPolicy: '14-day return', inStock: true },
  { id: 5, name: 'Women\'s Embroidered Kurti', cat: 'Clothing', price: 899, original: 1799, rating: 4.4, img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4aee?w=400&q=80', badge: 'New', brand: 'Biba', specs: 'Sizes: XS–3XL · Rayon Cotton Blend · Hand Embroidered · Ethnic', desc: 'Vibrant ethnic kurti with intricate Chikankari embroidery. Lightweight rayon-cotton blend keeps you cool all day. Pairs with palazzo or jeans.', warranty: null, delivery: '4–6 days', returnPolicy: '14-day return', inStock: true },
  { id: 6, name: 'Sony WH-1000XM5 Headphones', cat: 'Electronics', price: 24990, original: 34990, rating: 4.8, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80', badge: 'Deal', brand: 'Sony', specs: '30hr Battery · ANC · LDAC · Multipoint · Foldable', desc: 'Industry-leading Active Noise Cancellation with 8 microphones and Auto NC Optimizer. Crystal-clear hands-free calling. 30-hour battery life.', warranty: '1 Year Sony India', delivery: 'Free delivery by tomorrow', returnPolicy: '10-day return', inStock: true },
  { id: 7, name: 'Premium Badam (Almonds) 1kg', cat: 'Dry Fruits', price: 1099, original: 1499, rating: 4.8, img: 'https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=400&q=80', badge: null, brand: 'Nutty Bros', specs: 'California Grade · Raw · Unsalted · 1kg resealable pouch', desc: 'California almonds known for their superior size and mild, buttery flavour. Rich in Vitamin E, magnesium and healthy fats. Great for snacking or milk.', warranty: null, delivery: '2–3 days', returnPolicy: '7-day freshness', inStock: true },
  { id: 8, name: 'Relaxed Fit Cargo Trousers', cat: 'Clothing', price: 1599, original: 2999, rating: 4.3, img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80', badge: null, brand: 'H&M', specs: 'Sizes: 28–40W · Cotton Twill · 6 Pockets · Unisex', desc: 'Versatile cargo trousers with 6 functional pockets. Cotton twill fabric with a slightly stretchy waistband for all-day comfort.', warranty: null, delivery: '5–7 days', returnPolicy: '30-day return', inStock: true },
  { id: 9, name: 'Pistachio Kernels Roasted (250g)', cat: 'Dry Fruits', price: 549, original: 749, rating: 4.7, img: 'https://images.unsplash.com/photo-1590080876498-21493bbeef7e?w=400&q=80', badge: 'Bestseller', brand: 'Nutty Bros', specs: 'Iranian Grade A · Lightly Salted · 250g', desc: 'Hand-selected Iranian pistachios with a rich, buttery flavour. Lightly sea-salted and slow-roasted to perfection. Great for snacking, baking and garnishing.', warranty: null, delivery: '2–3 days', returnPolicy: '7-day freshness', inStock: true },
  { id: 10, name: 'LG OLED C3 55"', cat: 'Electronics', price: 119990, original: 149990, rating: 4.9, img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80', badge: 'Editor\'s Choice', brand: 'LG', specs: '4K OLED · 120Hz · Dolby Vision IQ · webOS 23 · G-Sync', desc: 'The benchmark OLED TV for cinephiles. Perfect black levels, infinite contrast and 120Hz for gaming. Dolby Vision IQ automatically adjusts picture based on room lighting.', warranty: '2 Year LG Extended', delivery: 'Free installation in 72 hours', returnPolicy: '10-day return', inStock: true },
  { id: 11, name: 'Floral Maxi Dress', cat: 'Clothing', price: 1199, original: 2499, rating: 4.6, img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80', badge: 'Trending', brand: 'Zara', specs: 'Sizes: XS–XL · Viscose Blend · Button-front · Adjustable straps', desc: 'Effortlessly chic floral midi dress with a button-front placket and adjustable straps. Breathable viscose blend flows beautifully — from beach to bistro.', warranty: null, delivery: '3–5 days', returnPolicy: '21-day return', inStock: true },
  { id: 12, name: 'Mixed Nuts Gift Box 500g', cat: 'Dry Fruits', price: 1299, original: 1699, rating: 4.9, img: 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=400&q=80', badge: 'Gift Pick', brand: 'Nutty Bros', specs: 'Cashews + Almonds + Pistachios + Walnuts + Raisins · Gift Boxed', desc: 'A premium curated gift box with 5 varieties of nuts and dried fruits in a beautiful wooden tray. Perfect for Diwali, birthdays and corporate gifting.', warranty: null, delivery: '1–2 days (Express)', returnPolicy: '7-day freshness', inStock: true },
];

const CATS = ['All', 'Electronics', 'Clothing', 'Dry Fruits'];

function ProductModal({ p, onClose }) {
  const [qty, setQty] = useState(1);
  const discount = Math.round((1 - p.price / p.original) * 100);
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', overflowY: 'auto', padding: '30px 20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: 800, margin: '0 auto', background: '#000d26', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <div style={{ height: 360 }}><img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <p style={{ fontSize: 11, color: '#3b82f6', fontWeight: 700, textTransform: 'uppercase' }}>{p.brand} · {p.cat}</p>
              <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%', width: 30, height: 30, color: '#fff', cursor: 'pointer' }}>✕</button>
            </div>
            {p.badge && <span style={{ display: 'inline-block', background: 'rgba(59,130,246,0.15)', borderRadius: 6, padding: '2px 10px', fontSize: 11, fontWeight: 700, color: '#60a5fa' }}>{p.badge}</span>}
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>{p.name}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: '#3b82f6' }}>₹{p.price.toLocaleString()}</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through' }}>₹{p.original.toLocaleString()}</span>
              <span style={{ fontSize: 11, color: '#10b981', fontWeight: 700 }}>{discount}% off</span>
            </div>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>⭐ {p.rating} · {p.specs}</p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{p.desc}</p>
            <div style={{ background: 'rgba(59,130,246,0.07)', borderRadius: 8, padding: '10px 12px', fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
              <p>🚚 {p.delivery}</p><p>↩️ {p.returnPolicy}</p>{p.warranty && <p>🛡️ {p.warranty}</p>}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.07)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.12)' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ background: 'none', border: 'none', color: '#fff', padding: '5px 10px', cursor: 'pointer' }}>−</button>
                <span style={{ padding: '5px 10px', fontWeight: 700 }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ background: 'none', border: 'none', color: '#fff', padding: '5px 10px', cursor: 'pointer' }}>+</button>
              </div>
              <button style={{ flex: 1, background: 'linear-gradient(135deg,#3b82f6,#6366f1)', border: 'none', borderRadius: 8, padding: '9px 0', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>🛒 Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EcoProducts() {
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState(null);
  const [hov, setHov] = useState(null);
  const [cart, setCart] = useState([]);
  const filtered = cat === 'All' ? ITEMS : ITEMS.filter(p => p.cat === cat);
  return (
    <div style={{ background: '#000814', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <EcoNav />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 80px' }}>
        <h1 style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>All Products</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 24 }}>{filtered.length} products · Click any card for full details</p>
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
          {CATS.map(c => <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${cat === c ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '5px 14px', fontSize: 13, color: cat === c ? '#60a5fa' : 'rgba(255,255,255,0.5)', cursor: 'pointer', fontWeight: cat === c ? 700 : 400 }}>{c}</button>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 18 }}>
          {filtered.map((p, i) => (
            <div key={p.id} onClick={() => setSelected(p)} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 14, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 190, overflow: 'hidden', position: 'relative' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.05)' : 'scale(1)' }} />
                {p.badge && <span style={{ position: 'absolute', top: 10, left: 10, background: '#3b82f6', borderRadius: 5, padding: '2px 8px', fontSize: 10, fontWeight: 700 }}>{p.badge}</span>}
                <span style={{ position: 'absolute', bottom: 10, right: 10, background: 'rgba(0,0,0,0.65)', borderRadius: 4, padding: '2px 8px', fontSize: 10, fontWeight: 700 }}>{p.cat}</span>
              </div>
              <div style={{ padding: '12px 14px 14px' }}>
                <p style={{ fontSize: 10, color: '#60a5fa', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{p.brand}</p>
                <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, lineHeight: 1.4 }}>{p.name}</h3>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginBottom: 8 }}>⭐ {p.rating}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontWeight: 800, color: '#3b82f6', fontSize: 14 }}>₹{p.price.toLocaleString()}</span>
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)', textDecoration: 'line-through', marginLeft: 6 }}>₹{p.original.toLocaleString()}</span>
                  </div>
                  <button onClick={e => { e.stopPropagation(); setCart(c => [...c, p.id]); }} style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: 6, padding: '5px 10px', color: '#60a5fa', fontWeight: 700, fontSize: 11, cursor: 'pointer' }}>+ Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && <ProductModal p={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
