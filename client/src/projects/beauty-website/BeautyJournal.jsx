import React from 'react';
import { Link } from 'react-router-dom';
import BeautyNav from './BeautyNav';

const POSTS = [
  { tag: 'Skincare', title: "The 10-Minute Morning Ritual That Changed My Skin", excerpt: "A dermatologist-approved five-step routine that works for every skin type — no exceptions.", img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80', author: 'Dr. Ananya Rao' },
  { tag: 'Makeup', title: "Glass Skin: The Korean Beauty Secret Decoded", excerpt: "How to achieve that luminous, almost translucent complexion that has everyone talking.", img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80', author: 'Meera Pillai' },
  { tag: 'Wellness', title: "Why Sleep Is Your Most Powerful Beauty Tool", excerpt: "Collagen, cell renewal and stress hormones — what really happens to your skin overnight.", img: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80', author: 'Isha Menon' },
];

export default function BeautyJournal() {
  return (
    <div style={{ background: '#0f0609', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <BeautyNav />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '52px 24px 80px' }}>
        <h1 style={{ fontSize: 38, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>The Journal</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 40 }}>Beauty secrets, skincare science and expert rituals from our editors.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 24 }}>
          {POSTS.map((p, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, overflow: 'hidden', cursor: 'pointer' }}>
              <div style={{ height: 210, overflow: 'hidden' }}>
                <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .85 }} />
              </div>
              <div style={{ padding: '18px 20px 22px' }}>
                <span style={{ fontSize: 11, color: '#f472b6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{p.tag}</span>
                <h3 style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.35, margin: '8px 0 8px' }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, marginBottom: 14 }}>{p.excerpt}</p>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>✍️ {p.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
