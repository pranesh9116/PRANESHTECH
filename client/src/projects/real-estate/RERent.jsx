import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RENav from './RENav';

export default function RERent() {
  const [hov, setHov] = useState(null);
  const listings = [
    { title: '2 BHK Apartment, Koramangala', rent: '₹28,000/mo', beds: 2, baths: 2, area: '1,100 sq.ft', img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80', available: 'Available Now' },
    { title: '1 BHK Studio, HSR Layout', rent: '₹16,500/mo', beds: 1, baths: 1, area: '650 sq.ft', img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80', available: 'Apr 1, 2026' },
    { title: '3 BHK Villa, Sarjapur', rent: '₹52,000/mo', beds: 3, baths: 3, area: '2,200 sq.ft', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80', available: 'Available Now' },
    { title: '4 BHK Penthouse, Indiranagar', rent: '₹95,000/mo', beds: 4, baths: 4, area: '3,600 sq.ft', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80', available: 'Mar 20, 2026' },
  ];
  return (
    <div style={{ background: '#060c17', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <RENav />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>
        <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Rentals in Bangalore</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 36 }}>{listings.length} properties available for rent</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 22 }}>
          {listings.map((l, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? '#34d399' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, overflow: 'hidden', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none', boxShadow: hov === i ? '0 14px 40px rgba(52,211,153,0.1)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 185, overflow: 'hidden', position: 'relative' }}>
                <img src={l.img} alt={l.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.05)' : 'scale(1)', opacity: .9 }} />
                <span style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,0.75)', borderRadius: 8, padding: '4px 12px', fontSize: 13, fontWeight: 800 }}>{l.rent}</span>
                <span style={{ position: 'absolute', top: 12, left: 12, background: l.available === 'Available Now' ? 'rgba(52,211,153,0.8)' : 'rgba(251,191,36,0.8)', borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700, color: '#000' }}>{l.available}</span>
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>{l.title}</h3>
                <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
                  <span>🛏 {l.beds} Beds</span><span>🚿 {l.baths} Baths</span><span>📐 {l.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
