import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogNav from './BlogNav';

const POSTS = [
  { tag: 'Travel', title: 'The Alps: Reconnecting with High-Altitude Serenity', excerpt: 'Three weeks in the Swiss Alps taught me more about silence than a decade of meditation apps ever could.', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', time: '6 min read', author: 'Elena Markov' },
  { tag: 'Food', title: 'The 7 Best Plant-Based Kitchens in Paris', excerpt: "From L'Arpège to Wild & The Moon — Paris's vegan scene has finally arrived, and it's extraordinary.", img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80', time: '5 min read', author: 'Marc Dubois' },
  { tag: 'Wellness', title: 'The Art of Mindful Living: A 2024 Guide', excerpt: 'Practical, evidence-backed habits that fit into any schedule — from micro-meditations to digital-free mornings.', img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80', time: '8 min read', author: 'Sophie Lin' },
  { tag: 'Style', title: 'Slow Fashion: Why Less Really Is More', excerpt: 'How capsule wardrobes and mindful consumption are reshaping how we think about clothing.', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80', time: '5 min read', author: 'Isla Brandt' },
  { tag: 'Home', title: "Biophilic Design: Bringing Nature Indoors", excerpt: "Plants, natural light and organic shapes — how your home's connection to nature affects wellbeing.", img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80', time: '4 min read', author: 'Tom Reed' },
  { tag: 'Travel', title: 'Venice After Dark: Finding Peace in the Floating City', excerpt: 'Beneath the tourist glare, a quieter, more magnificent Venice emerges after midnight.', img: 'https://images.unsplash.com/photo-1534113414509-0eec2bfb493f?w=600&q=80', time: '7 min read', author: 'Giulia Rossi' },
];

export default function Lifestyle() {
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background: '#080d0a', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter',sans-serif" }}>
      <style>{`a{text-decoration:none;color:inherit}img{display:block;max-width:100%}*{box-sizing:border-box;margin:0;padding:0}.lcard:hover{border-color:rgba(52,211,153,0.5)!important;transform:translateY(-4px);box-shadow:0 16px 40px rgba(52,211,153,0.12)!important}`}</style>
      {/* Nav */}
      <BlogNav />
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '52px 24px 80px' }}>
        <div style={{ marginBottom: 48 }}>
          <span style={{ display: 'inline-block', background: 'rgba(52,211,153,0.12)', border: '1px solid rgba(52,211,153,0.3)', borderRadius: 20, padding: '4px 16px', fontSize: 12, color: '#34d399', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>🌿 Lifestyle</span>
          <h1 style={{ fontSize: 'clamp(28px,4vw,46px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 12 }}>Live Beautifully, Live Mindfully</h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 16, maxWidth: 520, lineHeight: 1.65 }}>Curated stories on travel, food, wellness and the art of slowing down.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 24 }}>
          {POSTS.map((p, i) => (
            <div key={i} className="lcard" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s ease' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 200, overflow: 'hidden' }}>
                <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)' }} />
              </div>
              <div style={{ padding: '18px 20px 22px' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{p.tag}</span>
                <h3 style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.35, margin: '8px 0 8px', color: '#f1f5f9' }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.42)', lineHeight: 1.6, marginBottom: 14 }}>{p.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
                  <span>✍️ {p.author}</span><span>⏱ {p.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '24px', textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
        <Link to="/blog-website" style={{ color: '#34d399', fontWeight: 700 }}>← Back to Chronicle</Link>
      </footer>
    </div>
  );
}
