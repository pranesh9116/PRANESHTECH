import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BeautyNav from './BeautyNav';

const PRODUCTS = [
  { id: 1, name: 'Vitamin C Brightening Serum', brand: 'Luxe Labs', price: 1299, original: 1999, rating: 4.8, reviews: 3241, img: 'https://images.unsplash.com/photo-1570194065650-d99fb4b38c49?w=400&q=80', badge: 'Best Seller', category: 'Serums', skin: 'All Skin Types', desc: 'Award-winning 15% L-ascorbic acid formula. Visibly brightens and reduces fine lines in 4 weeks.', ingredients: 'L-Ascorbic Acid 15%, Ferulic Acid 0.5%, Vitamin E 1%, Hyaluronic Acid, Niacinamide 5%', howToUse: 'Apply 3–4 drops to cleansed face each morning before moisturiser. Always follow with SPF 30+.', results: '87% of users reported brighter skin in 4 weeks.' },
  { id: 2, name: 'Retinol Renewal Night Cream', brand: 'Luxe Labs', price: 1799, original: 2499, rating: 4.7, reviews: 2180, img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80', badge: 'New', category: 'Moisturisers', skin: 'Normal to Dry', desc: '0.3% encapsulated retinol in a time-release formula. Smooths fine lines and stimulates collagen overnight.', ingredients: 'Encapsulated Retinol 0.3%, Peptide Complex, Ceramides NP/EOP/AP, Shea Butter, Squalane', howToUse: 'Apply a pea-sized amount at night. Start 2× per week, increase gradually.', results: '92% reported smoother texture after 8 weeks.' },
  { id: 3, name: 'Hyaluronic Acid Moisture Surge', brand: 'AquaGlow', price: 899, original: 1299, rating: 4.9, reviews: 5120, img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80', badge: 'Top Rated', category: 'Serums', skin: 'All Skin Types', desc: 'Triple-molecular-weight hyaluronic acid that plumps and repairs in 3 layers simultaneously.', ingredients: 'Sodium Hyaluronate (3 weights), Provitamin B5, Centella Asiatica, Allantoin', howToUse: 'Apply to damp skin morning and night. Follow with moisturiser.', results: '24hr hydration, visible plumping from first use.' },
  { id: 4, name: 'SPF 50+ Invisible Sunscreen', brand: 'SunSafe', price: 699, original: 999, rating: 4.6, reviews: 4300, img: 'https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=400&q=80', badge: null, category: 'Sun Care', skin: 'All Skin Types', desc: 'Ultra-light UVA/UVB protection that layers invisibly under makeup. No white cast.', ingredients: 'Tinosorb S, Tinosorb M, Uvinul A Plus, Niacinamide 4%, Green Tea Extract', howToUse: 'Apply generously 15 minutes before sun exposure. Reapply every 2 hours.', results: 'PA++++ rating. No white cast on all skin tones.' },
  { id: 5, name: 'Niacinamide 10% Pore Minimiser', brand: 'ClearSkin', price: 549, original: 799, rating: 4.5, reviews: 6780, img: 'https://images.unsplash.com/photo-1599733594230-6b823276d2b2?w=400&q=80', badge: 'Viral', category: 'Serums', skin: 'Oily / Combination', desc: 'Clinical-strength niacinamide that minimises pores, controls sebum and fades dark spots.', ingredients: 'Niacinamide 10%, Zinc PCA 1%, Panthenol, Glycerin, Centella', howToUse: 'Apply 2–3 drops morning and night after cleansing. Do not mix with Vitamin C.', results: '79% reduction in pore appearance after 6 weeks.' },
  { id: 6, name: 'Ceramide Barrier Repair Moisturiser', brand: 'Dermfix', price: 1099, original: 1499, rating: 4.8, reviews: 2890, img: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&q=80', badge: 'Dermatologist Approved', category: 'Moisturisers', skin: 'Sensitive / Dry', desc: 'Three essential ceramides that restore the skin barrier damaged by over-cleansing and pollution.', ingredients: 'Ceramide Complex (NP/AP/EOP), Cholesterol, Fatty Acids, Peptides, Hyaluronic Acid', howToUse: 'Apply morning and night to face and neck. Suitable for daily use.', results: 'Clinically proven to restore barrier integrity in 7 days.' },
  { id: 7, name: 'AHA/BHA Exfoliating Toner', brand: 'GlowAcid', price: 799, original: 1199, rating: 4.4, reviews: 3450, img: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&q=80', badge: null, category: 'Toners', skin: 'Normal to Oily', desc: 'Glycolic 7%, lactic 5%, and salicylic 1.5% work together to resurface and clarify skin.', ingredients: 'Glycolic Acid 7%, Lactic Acid 5%, Salicylic Acid 1.5%, Witch Hazel, Aloe Vera', howToUse: 'Apply with cotton pad at night, 3× per week. Do not use with other exfoliants.', results: '68% of users saw clearer skin in 2 weeks.' },
  { id: 8, name: 'Tranexamic Acid Dark Spot Corrector', brand: 'Luxe Labs', price: 1499, original: 1999, rating: 4.7, reviews: 1920, img: 'https://images.unsplash.com/photo-1614859324669-927e3d8b4d2c?w=400&q=80', badge: 'New', category: 'Serums', skin: 'All Skin Types', desc: 'Tranexamic acid 5% with kojic acid and alpha-arbutin targets stubborn hyperpigmentation.', ingredients: 'Tranexamic Acid 5%, Kojic Acid 2%, Alpha-Arbutin 2%, Vitamin C 5%, Ferulic Acid', howToUse: 'Apply morning and night. Combine with SPF during daytime.', results: '84% visible spot reduction in 8 weeks.' },
  { id: 9, name: 'Bakuchiol Plant Retinol Serum', brand: 'EcoGlow', price: 1699, original: 2199, rating: 4.6, reviews: 1340, img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&q=80', badge: 'Vegan', category: 'Serums', skin: 'Sensitive', desc: 'Bakuchiol 1% — the plant-based retinol alternative with zero irritation, safe for pregnancy.', ingredients: 'Bakuchiol 1%, Squalane, Rosehip Oil, Vitamin E, Sea Buckthorn', howToUse: 'Apply morning or evening. Safe to combine with Vitamin C and AHAs.', results: 'Comparable to 0.5% retinol with zero irritation.' },
  { id: 10, name: 'Peptide Anti-Ageing Eye Cream', brand: 'Luxe Labs', price: 1899, original: 2499, rating: 4.8, reviews: 2100, img: 'https://images.unsplash.com/photo-1556228994-c1c63a89c89a?w=400&q=80', badge: 'Premium', category: 'Eye Care', skin: 'All Skin Types', desc: 'Argireline, Leuphasyl and Matrixyl 3000 target crow\'s feet, puffiness and dark circles.', ingredients: 'Argireline 10%, Leuphasyl 4%, Matrixyl 3000, Caffeine 3%, Hyaluronic Acid', howToUse: 'Gently tap a rice-grain amount around the orbital bone twice daily.', results: '91% reduction in fine lines in 12 weeks.' },
  { id: 11, name: 'Squalane Facial Oil', brand: 'BiomeBeauty', price: 999, original: 1499, rating: 4.9, reviews: 4560, img: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?w=400&q=80', badge: 'Sustainable', category: 'Face Oils', skin: 'All', desc: '100% plant-derived squalane from sugarcane. Non-comedogenic, deeply nourishing.', ingredients: '100% Pure Phyto-Squalane (Sugarcane)', howToUse: 'Mix 2–3 drops with moisturiser or apply directly before bed.', results: 'Non-comedogenic. Dermatologist tested.' },
  { id: 12, name: 'Mandelic Acid Radiance Peel', brand: 'GlowAcid', price: 1199, original: 1699, rating: 4.5, reviews: 980, img: 'https://images.unsplash.com/photo-1571019613576-2b22c76fd955?w=400&q=80', badge: null, category: 'Treatments', skin: 'Sensitive to Normal', desc: '10% mandelic acid — the gentlest AHA for sensitive skin that resurfaces and fades PIH.', ingredients: 'Mandelic Acid 10%, Azelaic Acid 5%, Allantoin, Calendula Extract', howToUse: 'Apply to dry skin. Leave 20–30 minutes then rinse. 1× per week.', results: 'Ideal for sensitive or darker skin tones.' },
];

const CATS = ['All', 'Serums', 'Moisturisers', 'Sun Care', 'Toners', 'Eye Care', 'Face Oils', 'Treatments'];

function ProductDetail({ product, onClose }) {
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('info');
  const discount = Math.round((1 - product.price / product.original) * 100);
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', overflowY: 'auto', padding: '30px 20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: 780, margin: '0 auto', background: '#120810', border: '1px solid rgba(244,63,94,0.2)', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <div style={{ height: 340 }}><img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <p style={{ fontSize: 11, color: '#f43f5e', fontWeight: 700, textTransform: 'uppercase' }}>{product.brand}</p>
              <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%', width: 30, height: 30, color: '#fff', cursor: 'pointer' }}>✕</button>
            </div>
            {product.badge && <span style={{ display: 'inline-block', background: 'rgba(244,63,94,0.15)', borderRadius: 6, padding: '2px 10px', fontSize: 11, fontWeight: 700, color: '#f43f5e' }}>{product.badge}</span>}
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#fff', lineHeight: 1.3 }}>{product.name}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: '#f43f5e' }}>₹{product.price}</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through' }}>₹{product.original}</span>
              <span style={{ fontSize: 11, color: '#10b981', fontWeight: 700 }}>{discount}% off</span>
            </div>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>⭐ {product.rating} ({product.reviews.toLocaleString()} reviews)</p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{product.desc}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.07)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.12)' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ background: 'none', border: 'none', color: '#fff', padding: '5px 10px', cursor: 'pointer' }}>−</button>
                <span style={{ padding: '5px 10px', fontWeight: 700 }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ background: 'none', border: 'none', color: '#fff', padding: '5px 10px', cursor: 'pointer' }}>+</button>
              </div>
              <button style={{ flex: 1, background: 'linear-gradient(135deg,#f43f5e,#e11d48)', border: 'none', borderRadius: 8, padding: '9px 0', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Add to Cart</button>
            </div>
          </div>
        </div>
        <div style={{ padding: '0 24px 24px' }}>
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 14 }}>
            {['info', 'ingredients', 'how to use'].map(t => <button key={t} onClick={() => setTab(t)} style={{ padding: '8px 16px', background: 'none', border: 'none', borderBottom: `2px solid ${tab === t ? '#f43f5e' : 'transparent'}`, color: tab === t ? '#f43f5e' : 'rgba(255,255,255,0.4)', fontWeight: tab === t ? 700 : 400, fontSize: 12, cursor: 'pointer', textTransform: 'capitalize' }}>{t}</button>)}
          </div>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7 }}>{tab === 'info' ? `Skin Type: ${product.skin} · ${product.results}` : tab === 'ingredients' ? product.ingredients : product.howToUse}</p>
        </div>
      </div>
    </div>
  );
}

export default function SkincareCollection() {
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);
  const [hov, setHov] = useState(null);
  const filtered = cat === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);
  return (
    <div style={{ background: '#0f060a', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <BeautyNav />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>Skincare Collection</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 32 }}>{filtered.length} products · Click any card for full details</p>
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
          {CATS.map(c => <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? 'rgba(244,63,94,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${cat === c ? 'rgba(244,63,94,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '5px 14px', fontSize: 13, color: cat === c ? '#f43f5e' : 'rgba(255,255,255,0.5)', cursor: 'pointer', fontWeight: cat === c ? 700 : 400, transition: 'all 0.2s' }}>{c}</button>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 20 }}>
          {filtered.map((p, i) => (
            <div key={p.id} onClick={() => setSelected(p)} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? 'rgba(244,63,94,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 14, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 190, overflow: 'hidden', position: 'relative' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.05)' : 'scale(1)' }} />
                {p.badge && <span style={{ position: 'absolute', top: 10, left: 10, background: '#f43f5e', borderRadius: 5, padding: '2px 8px', fontSize: 10, fontWeight: 700 }}>{p.badge}</span>}
              </div>
              <div style={{ padding: '12px 14px 16px' }}>
                <p style={{ fontSize: 10, color: '#f43f5e', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{p.brand}</p>
                <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, lineHeight: 1.4 }}>{p.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <span style={{ fontWeight: 800, color: '#f43f5e', fontSize: 14 }}>₹{p.price}</span>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', textDecoration: 'line-through' }}>₹{p.original}</span>
                </div>
                <button onClick={e => { e.stopPropagation(); setCart(c => [...c, p.id]); }} style={{ width: '100%', background: 'rgba(244,63,94,0.15)', border: '1px solid rgba(244,63,94,0.3)', borderRadius: 8, padding: '7px 0', color: '#f43f5e', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && <ProductDetail product={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
