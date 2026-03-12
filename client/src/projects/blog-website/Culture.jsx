import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogNav from './BlogNav';

const ITEMS = [
  { cat: 'Exhibition', title: 'Brutalism Reimagined: The New Wave at the V&A', excerpt: 'A sprawling retrospective that reframes concrete architecture as liberation rather than oppression.', img: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80', venue: 'V&A Museum, London' },
  { cat: 'Music', title: "Billie Eilish's Radical Reinvention", excerpt: 'How the pop superstar shed her signature sound and emerged with something far more enduring.', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80', venue: 'Feature' },
  { cat: 'Theatre', title: 'The Evolution of Modern Stage Design', excerpt: 'From minimalist black boxes to fully immersive environments — architects are rethinking performance.', img: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&q=80', venue: 'National Theatre, London' },
  { cat: 'Film', title: "Cannes 2024: Films That Will Define the Decade", excerpt: 'Our critics weigh in on the ten films from this year\'s festival that will shape cinema for years to come.', img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80', venue: 'Feature' },
  { cat: 'Art', title: 'AI-Generated Art and the Question of Authorship', excerpt: 'As galleries begin showing machine-created work, curators and critics are trying to find new frameworks.', img: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&q=80', venue: 'Analysis' },
  { cat: 'Dance', title: 'The Resurgence of Contemporary Dance', excerpt: 'After years in the shadows of ballet and hip-hop, contemporary dance is finding its mainstream moment.', img: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=600&q=80', venue: 'Feature' },
];

export default function Culture() {
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background: '#0d070f', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter',sans-serif" }}>
      <style>{`a{text-decoration:none;color:inherit}*{box-sizing:border-box;margin:0;padding:0}img{display:block;max-width:100%}.cc:hover{border-color:rgba(167,139,250,0.5)!important;transform:translateY(-4px)}`}</style>
      <BlogNav />
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '52px 24px 80px' }}>
        <div style={{ marginBottom: 44 }}>
          <h1 style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>The Culturalist</h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15 }}>Arts, exhibitions, music and stage design — your curated cultural guide.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 22 }}>
          {ITEMS.map((it, i) => (
            <div key={i} className="cc" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s ease', boxShadow: '0 2px 12px rgba(0,0,0,0.3)' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 190, overflow: 'hidden', position: 'relative' }}>
                <img src={it.img} alt={it.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)', opacity: .85 }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.5) 0%,transparent 60%)' }} />
                <span style={{ position: 'absolute', top: 12, left: 14, background: 'rgba(167,139,250,0.25)', border: '1px solid rgba(167,139,250,0.5)', borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700, color: '#a78bfa' }}>{it.cat}</span>
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35, marginBottom: 8, color: '#f1f5f9' }}>{it.title}</h3>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.42)', lineHeight: 1.6, marginBottom: 10 }}>{it.excerpt}</p>
                <p style={{ fontSize: 12, color: '#a78bfa', fontWeight: 600 }}>📍 {it.venue}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
