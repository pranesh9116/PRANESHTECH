import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogNav from './BlogNav';

const NEWS = [
  { region: 'Europe', title: 'EU Parliament Passes Landmark AI Regulation Act', excerpt: 'The world-first legislation sets binding rules for high-risk AI systems across all 27 member states, effective from 2025.', img: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?w=600&q=80', hot: true },
  { region: 'Asia-Pacific', title: 'China-Taiwan Trade Relations Show Signs of Thaw', excerpt: 'After three years of diplomatic silence, back-channel negotiations have resumed in a signal cautiously welcomed by analysts.', img: 'https://images.unsplash.com/photo-1467745175203-d7e08d7a26ab?w=600&q=80', hot: false },
  { region: 'Americas', title: 'Amazon Deforestation Drops to 15-Year Low', excerpt: 'Brazilian government data shows a dramatic reversal driven by enforcement, satellite monitoring and indigenous land protections.', img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80', hot: false },
  { region: 'Middle East', title: 'Gulf States Announce Joint Renewable Energy Grid', excerpt: 'A $280bn interconnected solar and wind network aims to power 60% of the region\'s electricity needs by 2035.', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80', hot: false },
  { region: 'Africa', title: "Nigeria's Tech Sector Surpasses Oil in Export Value", excerpt: "For the first time in the nation's history, digital exports — led by fintech and SaaS platforms — have outpaced petroleum revenues.", img: 'https://images.unsplash.com/photo-1561489422-45f49c429135?w=600&q=80', hot: false },
  { region: 'Global', title: 'UN Climate Summit Produces Binding Finance Framework', excerpt: 'After contentious negotiations, developed nations have agreed to a legally binding $500bn annual transfer to emerging economies.', img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80', hot: true },
];

export default function WorldNews() {
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background: '#08100d', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter',sans-serif" }}>
      <style>{`a{text-decoration:none;color:inherit}*{box-sizing:border-box;margin:0;padding:0}img{display:block;max-width:100%}.nc:hover{border-color:rgba(251,146,60,0.5)!important;transform:translateY(-4px)}`}</style>
      <BlogNav />
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '52px 24px 80px' }}>
        <div style={{ marginBottom: 44 }}>
          <h1 style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Global Insights</h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15 }}>The international headlines that matter, with the context you need.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 22 }}>
          {NEWS.map((n, i) => (
            <div key={i} className="nc" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s ease' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 185, overflow: 'hidden', position: 'relative' }}>
                <img src={n.img} alt={n.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)', opacity: .82 }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 60%)' }} />
                <span style={{ position: 'absolute', top: 12, left: 14, background: 'rgba(251,146,60,0.2)', border: '1px solid rgba(251,146,60,0.5)', borderRadius: 6, fontSize: 11, fontWeight: 700, color: '#fb923c', padding: '3px 10px' }}>{n.region}</span>
                {n.hot && <span style={{ position: 'absolute', top: 12, right: 12, background: '#ef4444', borderRadius: 6, fontSize: 11, fontWeight: 700, color: '#fff', padding: '3px 10px' }}>🔥 BREAKING</span>}
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35, marginBottom: 8, color: '#f1f5f9' }}>{n.title}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.42)', lineHeight: 1.6 }}>{n.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
