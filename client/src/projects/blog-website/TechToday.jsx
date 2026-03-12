import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogNav from './BlogNav';

const TECH = [
  { cat: 'Gadgets', title: 'The Horizon Watch: A New Era of Wearable Intelligence', excerpt: 'Seamless biometrics, 10-day battery and a display that vanishes when unused — has wearable tech finally grown up?', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80', rating: '9.2/10' },
  { cat: 'AI', title: 'Gemini Ultra Redefines Multimodal AI', excerpt: "Google's latest model doesn't just understand text — it reasons across video, code and complex documents simultaneously.", img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80', rating: null },
  { cat: 'Security', title: 'Why Your Password Manager Might Not Be Enough in 2024', excerpt: 'Passkeys, hardware tokens and zero-knowledge architecture — what the new threat landscape demands.', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80', rating: null },
  { cat: 'Hardware', title: 'The M4 MacBook Pro: Six Months Later', excerpt: 'After half a year with Apple\'s most powerful laptop, we know what truly matters — and what doesn\'t.', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80', rating: '8.8/10' },
  { cat: 'Software', title: 'The New OS Architecture: Moving Everything to the Cloud', excerpt: 'Microsoft, Google and Apple are all converging on a future where your OS lives online. Is it inevitable?', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80', rating: null },
  { cat: 'Future Tech', title: 'Solid-State Batteries: 2026 Is the Year', excerpt: 'Multiple manufacturers are entering mass production. We visited three factories to see what\'s actually ready.', img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80', rating: null },
];

export default function TechToday() {
  const [hov, setHov] = useState(null);
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Gadgets', 'AI', 'Security', 'Hardware', 'Software', 'Future Tech'];
  const filtered = activeTab === 'All' ? TECH : TECH.filter(t => t.cat === activeTab);

  return (
    <div style={{ background: '#070b12', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter',sans-serif" }}>
      <style>{`a{text-decoration:none;color:inherit}*{box-sizing:border-box;margin:0;padding:0}img{display:block;max-width:100%}.tc:hover{border-color:rgba(96,165,250,0.5)!important;transform:translateY(-4px);box-shadow:0 16px 40px rgba(96,165,250,0.1)!important}`}</style>
      <BlogNav />
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '52px 24px 80px' }}>
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Tech Today</h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15 }}>Gadget reviews, AI news and the technology shaping tomorrow.</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 36 }}>
          {tabs.map(t => <button key={t} onClick={() => setActiveTab(t)} style={{ background: activeTab === t ? 'rgba(96,165,250,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${activeTab === t ? 'rgba(96,165,250,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '6px 16px', fontSize: 13, color: activeTab === t ? '#60a5fa' : 'rgba(255,255,255,0.5)', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s' }}>{t}</button>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 22 }}>
          {filtered.map((t, i) => (
            <div key={i} className="tc" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s ease' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 190, overflow: 'hidden', position: 'relative' }}>
                <img src={t.img} alt={t.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)', opacity: .85 }} />
                {t.rating && <div style={{ position: 'absolute', top: 12, right: 12, background: '#60a5fa', borderRadius: 8, padding: '3px 10px', fontSize: 12, fontWeight: 800, color: '#fff' }}>⭐ {t.rating}</div>}
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t.cat}</span>
                <h3 style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35, margin: '8px 0 8px', color: '#f1f5f9' }}>{t.title}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.42)', lineHeight: 1.6 }}>{t.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
