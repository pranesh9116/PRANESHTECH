import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RstNav from './RstNav';

const ITEMS = [
  { id: 1, name: 'Punjabi Chicken Curry', category: 'Mains', price: 380, spicy: 3, img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', veg: false, desc: 'Slow-cooked in cast iron with charred tomato and smoked paprika gravy.', ingredients: 'Country chicken, tomato, onion, garam masala, smoked paprika, cream', allergens: 'Dairy, Gluten', prep: '25 min', calories: 420, chef: 'Chef Arjun Singh' },
  { id: 2, name: 'Dal Makhani', category: 'Mains', price: 280, spicy: 1, img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80', veg: true, desc: 'Black lentils simmered for 12 hours with cream and a knob of butter.', ingredients: 'Black urad dal, kidney beans, tomato, cream, butter, kasuri methi', allergens: 'Dairy', prep: '15 min', calories: 310, chef: 'Chef Priya Patel' },
  { id: 3, name: 'Lamb Raan (Half)', category: 'Mains', price: 890, spicy: 2, img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', veg: false, desc: '36-spice slow roast lamb leg served with saffron basmati and raita.', ingredients: 'Lamb leg, 36-spice marinade, saffron, yogurt, ginger-garlic', allergens: 'Dairy', prep: '45 min', calories: 680, chef: 'Chef Arjun Singh' },
  { id: 4, name: 'Paneer Tikka', category: 'Starters', price: 320, spicy: 2, img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', veg: true, desc: 'Smoked cottage cheese cubes with ajwain, bell peppers and mint chutney.', ingredients: 'Paneer, bell pepper, onion, yogurt, ajwain, chaat masala', allergens: 'Dairy', prep: '15 min', calories: 280, chef: 'Chef Priya Patel' },
  { id: 5, name: 'Chicken Seekh Kebab', category: 'Starters', price: 360, spicy: 2, img: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80', veg: false, desc: 'Minced chicken with fresh herbs, green chilli and charcoal smoked finish.', ingredients: 'Chicken mince, green chilli, coriander, ginger, onion, spices', allergens: 'Gluten', prep: '20 min', calories: 330, chef: 'Chef Arjun Singh' },
  { id: 6, name: 'Truffle Arancini', category: 'Starters', price: 420, spicy: 0, img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&q=80', veg: true, desc: 'Crispy risotto balls with truffle oil and Parmigiano-Reggiano filling.', ingredients: 'Arborio rice, black truffle, Parmigiano, breadcrumbs, mozzarella', allergens: 'Dairy, Gluten, Eggs', prep: '20 min', calories: 390, chef: 'Chef Marco Rossi' },
  { id: 7, name: 'Burata & Heirloom Tomato', category: 'Starters', price: 480, spicy: 0, img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80', veg: true, desc: 'Imported burrata with heirloom tomatoes, aged balsamic and basil oil.', ingredients: 'Burrata, heirloom tomatoes, basil, aged balsamic, EVOO', allergens: 'Dairy', prep: '10 min', calories: 260, chef: 'Chef Marco Rossi' },
  { id: 8, name: 'Biryani — Dum Style Mutton', category: 'Rice', price: 520, spicy: 3, img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', veg: false, desc: 'Slow-dum cooked Dum Pukht biryani with tender mutton and fried shallots.', ingredients: 'Basmati rice, mutton, kewra water, saffron, fried onion, whole spices', allergens: 'Dairy', prep: '35 min', calories: 580, chef: 'Chef Arjun Singh' },
  { id: 9, name: 'Mango Kulfi Falooda', category: 'Desserts', price: 220, spicy: 0, img: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&q=80', veg: true, desc: 'Alphonso mango kulfi on vermicelli with rose syrup and sabja seeds.', ingredients: 'Alphonso mango, full-fat milk, sabja, vermicelli, rose syrup', allergens: 'Dairy', prep: '5 min', calories: 310, chef: 'Chef Priya Patel' },
  { id: 10, name: 'Gulab Jamun Cheesecake', category: 'Desserts', price: 290, spicy: 0, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80', veg: true, desc: 'New York-style cheesecake with embedded gulab jamun and saffron toffee sauce.', ingredients: 'Cream cheese, gulab jamun, saffron, biscuit crust, toffee', allergens: 'Dairy, Gluten, Eggs', prep: '8 min', calories: 480, chef: 'Chef Priya Patel' },
  { id: 11, name: 'Masala Chai — House Blend', category: 'Beverages', price: 120, spicy: 1, img: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400&q=80', veg: true, desc: 'Our signature 9-spice chai brewed strong with whole milk and jaggery.', ingredients: 'Darjeeling tea, whole milk, ginger, cardamom, cinnamon, star anise, jaggery', allergens: 'Dairy', prep: '7 min', calories: 95, chef: 'Chef Priya Patel' },
  { id: 12, name: 'Raw Mango Mojito', category: 'Beverages', price: 180, spicy: 0, img: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&q=80', veg: true, desc: 'Kachcha aam with mint, black salt, soda and a chilli rim — utterly addictive.', ingredients: 'Raw mango pulp, mint, black salt, chilli, soda, lime', allergens: 'None', prep: '5 min', calories: 85, chef: 'Chef Marco Rossi' },
];

const CATS = ['All', 'Starters', 'Mains', 'Rice', 'Desserts', 'Beverages'];

function ItemDetail({ item, onClose }) {
  const [qty, setQty] = useState(1);
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', overflowY: 'auto', padding: '30px 20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: 680, margin: '0 auto', background: '#0c0800', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ position: 'relative', height: 280 }}>
          <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,#0c0800 0%,transparent 60%)' }} />
          <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: '#fff', fontSize: 18, cursor: 'pointer' }}>✕</button>
          <span style={{ position: 'absolute', top: 16, left: 16, background: item.veg ? '#16a34a' : '#dc2626', borderRadius: 4, padding: '2px 8px', fontSize: 11, fontWeight: 700 }}>{item.veg ? '🟢 VEG' : '🔴 NON-VEG'}</span>
        </div>
        <div style={{ padding: '20px 28px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12 }}>
            <div>
              <span style={{ fontSize: 11, color: '#f59e0b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{item.category}</span>
              <h2 style={{ fontSize: 22, fontWeight: 900, color: '#fff', marginTop: 4 }}>{item.name}</h2>
            </div>
            <span style={{ fontSize: 22, fontWeight: 900, color: '#f59e0b' }}>₹{item.price}</span>
          </div>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.65, marginBottom: 18 }}>{item.desc}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 18 }}>
            {[['⏱️', 'Prep Time', item.prep], ['🌶️', 'Spice Level', '🌶️'.repeat(item.spicy) || 'Mild'], ['🔥', 'Calories', item.calories + ' kcal']].map(([ic, lbl, val]) => <div key={lbl} style={{ background: 'rgba(245,158,11,0.07)', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}><p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{lbl}</p><p style={{ fontSize: 13, fontWeight: 700 }}>{ic} {val}</p></div>)}
          </div>
          <div style={{ marginBottom: 14 }}>
            <p style={{ fontSize: 12, color: '#f59e0b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Ingredients</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{item.ingredients}</p>
          </div>
          <div style={{ marginBottom: 18 }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>Allergens: <span style={{ color: '#fbbf24' }}>{item.allergens}</span> · Chef: {item.chef}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.07)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.12)' }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ background: 'none', border: 'none', color: '#fff', padding: '6px 12px', cursor: 'pointer', fontSize: 16 }}>−</button>
              <span style={{ padding: '6px 12px', fontWeight: 700 }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} style={{ background: 'none', border: 'none', color: '#fff', padding: '6px 12px', cursor: 'pointer', fontSize: 16 }}>+</button>
            </div>
            <button style={{ flex: 1, background: 'linear-gradient(135deg,#f59e0b,#d97706)', border: 'none', borderRadius: 8, padding: '10px 0', color: '#000', fontWeight: 800, fontSize: 14, cursor: 'pointer' }}>Add to Order · ₹{item.price * qty}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RstMenu() {
  const [cat, setCat] = useState('All');
  const [veg, setVeg] = useState(false);
  const [selected, setSelected] = useState(null);
  const [ordered, setOrdered] = useState([]);
  const [hov, setHov] = useState(null);
  const filtered = ITEMS.filter(i => (cat === 'All' || i.category === cat) && (!veg || i.veg));
  return (
    <div style={{ background: '#0c0800', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <RstNav />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Our Menu</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 28 }}>Seasonal, fire-cooked cuisine · Click any dish for full details & ordering</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24, alignItems: 'center' }}>
          {CATS.map(c => <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${cat === c ? 'rgba(245,158,11,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '5px 14px', fontSize: 13, color: cat === c ? '#f59e0b' : 'rgba(255,255,255,0.5)', cursor: 'pointer', fontWeight: cat === c ? 700 : 400 }}>{c}</button>)}
          <button onClick={() => setVeg(v => !v)} style={{ background: veg ? 'rgba(22,163,74,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${veg ? 'rgba(22,163,74,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '5px 14px', fontSize: 13, color: veg ? '#4ade80' : 'rgba(255,255,255,0.5)', cursor: 'pointer', marginLeft: 'auto' }}>🟢 Veg Only</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 18 }}>
          {filtered.map((item, i) => (
            <div key={item.id} onClick={() => setSelected(item)} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? 'rgba(245,158,11,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 14, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 180, overflow: 'hidden', position: 'relative' }}>
                <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.05)' : 'scale(1)' }} />
                <span style={{ position: 'absolute', top: 10, left: 10, background: item.veg ? '#16a34a' : '#dc2626', borderRadius: 4, padding: '2px 8px', fontSize: 10, fontWeight: 700 }}>{item.veg ? '🟢' : '🔴'}</span>
                <span style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(0,0,0,0.65)', borderRadius: 4, padding: '2px 8px', fontSize: 10, fontWeight: 700 }}>{item.category}</span>
              </div>
              <div style={{ padding: '12px 14px 14px' }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, lineHeight: 1.4 }}>{item.name}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 8, lineHeight: 1.4 }}>{item.desc.slice(0, 65)}...</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 16, fontWeight: 900, color: '#f59e0b' }}>₹{item.price}</span>
                  <button onClick={e => { e.stopPropagation(); setOrdered(o => [...o, item.id]); }} style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.35)', borderRadius: 6, padding: '5px 12px', color: '#f59e0b', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>+ Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && <ItemDetail item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
