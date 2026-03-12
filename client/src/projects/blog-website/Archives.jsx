import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogNav from './BlogNav';

const ISSUES = [
  { year: '2024', month: 'March', tag: 'Technology', title: 'The Age of AI Coexistence', cover: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80' },
  { year: '2024', month: 'February', tag: 'Culture', title: 'Rethinking Urban Creativity', cover: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400&q=80' },
  { year: '2024', month: 'January', tag: 'Science', title: 'The New Genomics', cover: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&q=80' },
  { year: '2023', month: 'December', tag: 'Lifestyle', title: 'Slow Living in a Fast World', cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80' },
  { year: '2023', month: 'November', tag: 'Design', title: 'Material Intelligence', cover: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80' },
  { year: '2023', month: 'October', tag: 'World', title: 'Borders of the Future', cover: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5ce?w=400&q=80' },
  { year: '2023', month: 'September', tag: 'Technology', title: 'The Privacy Paradox', cover: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80' },
  { year: '2023', month: 'August', tag: 'Wellness', title: 'The Sleep Revolution', cover: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&q=80' },
];
const YEARS = ['All', '2024', '2023'];
const TAGS = ['All', 'Technology', 'Culture', 'Science', 'Lifestyle', 'Design', 'World', 'Wellness'];

export default function Archives() {
  const [year, setYear] = useState('All');
  const [tag, setTag] = useState('All');
  const [hov, setHov] = useState(null);
  const filtered = ISSUES.filter(i => (year === 'All' || i.year === year) && (tag === 'All' || i.tag === tag));

  return (
    <div style={{ background: '#09090f', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter',sans-serif" }}>
      <style>{`a{text-decoration:none;color:inherit}*{box-sizing:border-box;margin:0;padding:0}img{display:block;max-width:100%}.icard:hover{border-color:rgba(251,191,36,0.5)!important;transform:translateY(-4px)}`}</style>
      <BlogNav />
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '52px 24px 80px' }}>
        <h1 style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Magazine Archives</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 36 }}>Every issue, every story, organised and searchable.</p>
        {/* Filters */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
          {YEARS.map(y => <button key={y} onClick={() => setYear(y)} style={{ background: year === y ? 'rgba(251,191,36,0.2)' : 'rgba(255,255,255,0.06)', border: `1px solid ${year === y ? 'rgba(251,191,36,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '6px 16px', fontSize: 13, color: year === y ? '#fbbf24' : 'rgba(255,255,255,0.55)', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s' }}>{y}</button>)}
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 40, flexWrap: 'wrap' }}>
          {TAGS.map(t => <button key={t} onClick={() => setTag(t)} style={{ background: tag === t ? 'rgba(129,140,248,0.2)' : 'rgba(255,255,255,0.04)', border: `1px solid ${tag === t ? 'rgba(129,140,248,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 20, padding: '5px 14px', fontSize: 12, color: tag === t ? '#818cf8' : 'rgba(255,255,255,0.45)', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s' }}>{t}</button>)}
        </div>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, marginBottom: 24 }}>Showing {filtered.length} issue{filtered.length !== 1 ? 's' : ''}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 22 }}>
          {filtered.map((is, i) => (
            <div key={i} className="icard" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s ease', boxShadow: '0 2px 10px rgba(0,0,0,0.3)' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 170, overflow: 'hidden' }}>
                <img src={is.cover} alt={is.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.06)' : 'scale(1)', opacity: .85 }} />
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{is.tag}</span>
                <h3 style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.35, margin: '6px 0 6px', color: '#f1f5f9' }}>{is.title}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{is.month} {is.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
