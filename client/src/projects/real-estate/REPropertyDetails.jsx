import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RENav from './RENav';

export default function REPropertyDetails() {
  const [img, setImg] = useState(0);
  const imgs = [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
  ];
  const amenities = ['Swimming Pool','Gym','24/7 Security','Covered Parking','Children\'s Play Area','Clubhouse'];
  return (
    <div style={{ background: '#060c17', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <RENav />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32 }}>
          <div>
            {/* Gallery */}
            <div style={{ borderRadius: 16, overflow: 'hidden', height: 360, marginBottom: 12, position: 'relative' }}>
              <img src={imgs[img]} alt="Property" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
              {imgs.map((im, i) => <img key={i} src={im} alt="" onClick={() => setImg(i)} style={{ width: 96, height: 64, objectFit: 'cover', borderRadius: 10, cursor: 'pointer', border: `2px solid ${img === i ? '#60a5fa' : 'transparent'}`, opacity: img === i ? 1 : .6, transition: 'all 0.2s' }} />)}
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>4 BHK Premium Villa – Whitefield</h1>
            <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: 20 }}>📍 Whitefield, Bangalore – 560066</p>
            <div style={{ display: 'flex', gap: 24, marginBottom: 28, padding: '16px 0', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              {[['🛏','4 Bedrooms'],['🚿','3 Bathrooms'],['📐','2,800 sq.ft'],['🅿️','2 Parking']].map(([ic,la]) => <div key={la} style={{ textAlign: 'center' }}><div style={{ fontSize: 20 }}>{ic}</div><div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>{la}</div></div>)}
            </div>
            <h3 style={{ fontWeight: 700, marginBottom: 14 }}>About this property</h3>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, marginBottom: 24 }}>A stunning premium villa nestled in the green lanes of Whitefield. Built with high-quality materials, this home features marble flooring, modular kitchen, home automation and large sunlit spaces. Gated community with resort-style amenities.</p>
            <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Amenities</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {amenities.map(a => <span key={a} style={{ background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.25)', borderRadius: 20, padding: '5px 14px', fontSize: 13, color: '#60a5fa' }}>✓ {a}</span>)}
            </div>
          </div>
          <div style={{ height: 'fit-content', position: 'sticky', top: 80 }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(96,165,250,0.2)', borderRadius: 18, padding: '24px' }}>
              <p style={{ fontSize: 28, fontWeight: 900, color: '#60a5fa', marginBottom: 4 }}>₹2.8 Cr</p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 22 }}>₹10,000/sq.ft · Negotiable</p>
              <button style={{ width: '100%', background: 'linear-gradient(135deg,#60a5fa,#6366f1)', border: 'none', borderRadius: 12, padding: '13px 0', color: '#fff', fontWeight: 800, fontSize: 15, cursor: 'pointer', marginBottom: 12 }}>Schedule Site Visit</button>
              <button style={{ width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, padding: '13px 0', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer', marginBottom: 20 }}>Contact Agent</button>
              <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '16px', display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 44, height: 44, background: '#60a5fa', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#fff', flexShrink: 0 }}>S</div>
                <div><p style={{ fontWeight: 700, fontSize: 14 }}>Suresh Nair</p><p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Senior Property Advisor</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
