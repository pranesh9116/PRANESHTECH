import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogNav from './BlogNav';

const ARTICLES = [
  { id: 1, tag: 'Design', title: 'The Future of Sustainable Urban Architecture', excerpt: 'How cities are reimagining skylines with green facades, solar-integrated glass and biodegradable concrete.', author: 'Dr. Priya Nair', date: 'Mar 10, 2026', readTime: '8 min', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80', body: 'Cities around the world are undergoing a radical transformation. Architects and urban planners are blending biophilic design with cutting-edge structural engineering to create buildings that don\'t just coexist with nature — they contribute to it. From Singapore\'s Jewel Changi to Milan\'s Bosco Verticale, the template is being set for a carbon-neutral future.\n\nKey innovations include photovoltaic glass that generates electricity while remaining transparent, mycelium-based insulation panels that biodegrade harmlessly, and AI-driven ventilation systems that reduce energy use by up to 40%.' },
  { id: 2, tag: 'Technology', title: 'AI in Your Pocket: How LLMs Are Reshaping Daily Life', excerpt: 'From meal planning to legal drafts — the invisible hand of large language models in everyday decisions.', author: 'Rahul Mehta', date: 'Mar 9, 2026', readTime: '6 min', img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80', body: 'The dawn of on-device LLMs has changed everything. No longer reliant on cloud servers, models running locally on smartphones can draft emails, interpret lab results, and even negotiate on your behalf during an online checkout. The privacy implications are profound — and largely positive.' },
  { id: 3, tag: 'Culture', title: 'The Renaissance of Analogue: Why Vinyl Never Died', excerpt: 'Record stores are opening at rates unseen since the 1980s. Here\'s what\'s behind the warm, crackling comeback.', author: 'Ananya Krishnan', date: 'Mar 8, 2026', readTime: '5 min', img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80', body: 'In an era of lossless streaming, vinyl record sales have hit a 37-year high. The tactile ritual of dropping a needle on wax, reading liner notes, and living with imperfection appears to be exactly what a hyper-optimised generation craves. Independent record shops report 200% year-over-year growth in under-35 customers.' },
  { id: 4, tag: 'Travel', title: 'Bhutan 2026: Tourism That Heals the Planet', excerpt: 'The kingdom\'s radical "high value, low impact" model is now the global benchmark for regenerative travel.', author: 'Elena Markov', date: 'Mar 7, 2026', readTime: '7 min', img: 'https://images.unsplash.com/photo-1553856622-d1b352e9a211?w=600&q=80', body: 'Bhutan charges $250 per visitor per day as a Sustainable Development Fee — and every rupee funds education, healthcare and carbon sequestration. The result? A country that absorbs more CO₂ than it produces, a literacy rate above 90%, and tourism infrastructure built to last centuries.' },
  { id: 5, tag: 'Science', title: 'Room-Temperature Superconductors: The Breakthrough That Changes Everything', excerpt: 'A Korean research team\'s LK-99 successor has finally passed independent verification. Physics will never be the same.', author: 'Dr. James Okonkwo', date: 'Mar 6, 2026', readTime: '10 min', img: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=600&q=80', body: 'The implications of ambient-pressure room-temperature superconductivity are staggering: lossless power grids, maglev trains without specialised cooling, MRI machines in rural clinics, and quantum computers that fit in a briefcase. The peer-reviewed confirmation landed in Nature this week. Markets moved. So did history.' },
  { id: 6, tag: 'Food', title: 'Lab-Grown Coffee: Will Precision Fermentation Replace the Bean?', excerpt: 'Scientists have replicated the flavour compounds of Ethiopian Yirgacheffe without growing a single plant.', author: 'Fatima Al-Rashid', date: 'Mar 5, 2026', readTime: '5 min', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80', body: 'Using precision fermentation, Finnish startup Biozen Coffee has produced a brew that passed a double-blind taste test against premium arabica with 73% of participants preferring the lab-grown version. Water use is reduced by 94%, and there\'s no deforestation. Coffee farmers in Colombia and Ethiopia are understandably concerned.' },
  { id: 7, tag: 'Design', title: 'Wabi-Sabi in the Digital Age: Embracing Imperfection in UX', excerpt: 'The Japanese philosophy of finding beauty in the flawed is quietly revolutionising interface design.', author: 'Kenji Watanabe', date: 'Mar 4, 2026', readTime: '6 min', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', body: 'Perfect pixel grids are giving way to hand-drawn illustrations, deliberately uneven type, and interfaces that breathe and respond imperfectly. Duolingo\'s latest redesign, Notion\'s sketchy components and Figma\'s "messy desk" themes all point to the same cultural shift: users trust things that feel human.' },
  { id: 8, tag: 'Health', title: 'Sleep Architecture in the Age of ADHD: What Science Now Knows', excerpt: 'New MRI studies reveal how the ADHD brain cycles through sleep stages differently — and what to do about it.', author: 'Dr. Sarah Osei', date: 'Mar 3, 2026', readTime: '8 min', img: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80', body: 'Individuals with ADHD spend significantly less time in slow-wave sleep — the restorative phase responsible for memory consolidation and emotional regulation. New timed-light therapies and chronotype-adjusted schedules are showing 60% improvement in sleep quality without medication.' },
  { id: 9, tag: 'Finance', title: 'The Quiet Death of the 30-Year Mortgage', excerpt: 'In a 7% rate environment, a new generation has stopped waiting to buy and started building alternative wealth.', author: 'Omar Farhan', date: 'Mar 2, 2026', readTime: '7 min', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80', body: 'With 30-year fixed mortgage rates hovering near 7%, monthly payments on a median-priced home consume over 45% of median household income. Millennials and Gen Z are pivoting to co-ownership models, REITs, and geographic arbitrage — living in low-cost cities while investing in high-growth markets remotely.' },
  { id: 10, tag: 'Environment', title: 'The Great Mangrove Comeback: How Nations Are Reversing Coastal Erosion', excerpt: 'Restoration projects across 40 countries have planted 300 million mangrove seedlings since 2020.', author: 'Amara Diallo', date: 'Mar 1, 2026', readTime: '6 min', img: 'https://images.unsplash.com/photo-1518693028083-70c8c9c32ca4?w=600&q=80', body: 'Mangroves are among the most carbon-dense ecosystems on Earth — storing up to 1,000 tonnes of carbon per hectare. They also protect coastlines from storm surge, nurse juvenile fish populations, and filter pollutants from runoff. The restoration push is being led by Indonesia, Bangladesh, and a coalition of small island states.' },
  { id: 11, tag: 'Technology', title: 'Open-Source AI: Llama 4 and the Democratisation of Intelligence', excerpt: 'Meta\'s latest release has closed the gap with frontier proprietary models — and it runs on a gaming laptop.', author: 'Dev Sharma', date: 'Feb 28, 2026', readTime: '9 min', img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80', body: 'When Llama 4 outperformed GPT-4 on 11 of 15 standard benchmarks while running locally on commodity hardware, the AI industry reckoned with its premise. Startups no longer need $500K inference budgets. Students can train specialised models on laptops. The moat that frontier labs thought was permanent has sprung a very large leak.' },
  { id: 12, tag: 'Culture', title: 'The Second Golden Age of Long-Form Audio: Podcasts at 20', excerpt: 'Two decades on, podcasting has become the world\'s most intimate and influential medium.', author: 'Lena Fischer', date: 'Feb 27, 2026', readTime: '5 min', img: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&q=80', body: 'With 600 million monthly listeners globally, podcasting now rivals prime-time television in cultural influence. Long-form investigative shows like "Embedded" and "Serial" have overturned convictions, changed legislation, and launched careers. The format\'s intimacy — a voice directly in your ear — creates trust levels no other medium can replicate.' },
];
const TAG_COLORS = { Design:'#818cf8', Technology:'#60a5fa', Culture:'#a78bfa', Travel:'#34d399', Science:'#f59e0b', Food:'#fb923c', Health:'#f472b6', Finance:'#fbbf24', Environment:'#10b981', 'World News':'#38bdf8' };

function DetailModal({ article, onClose }) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', overflowY: 'auto', padding: '40px 20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: 720, margin: '0 auto', background: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.7)' }}>
        <div style={{ position: 'relative', height: 300 }}>
          <img src={article.img} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,#111827 0%,transparent 60%)' }} />
          <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: '#fff', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>
        <div style={{ padding: '28px 36px 40px' }}>
          <span style={{ display: 'inline-block', background: `${TAG_COLORS[article.tag] || '#818cf8'}20`, border: `1px solid ${TAG_COLORS[article.tag] || '#818cf8'}50`, borderRadius: 6, padding: '3px 12px', fontSize: 11, fontWeight: 700, color: TAG_COLORS[article.tag] || '#818cf8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>{article.tag}</span>
          <h2 style={{ fontSize: 24, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.3, marginBottom: 12, color: '#fff' }}>{article.title}</h2>
          <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 22 }}>
            <span>✍️ {article.author}</span><span>📅 {article.date}</span><span>⏱️ {article.readTime} read</span>
          </div>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: 18, fontStyle: 'italic' }}>{article.excerpt}</p>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 22 }}>
            {article.body.split('\n\n').map((para, i) => <p key={i} style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, marginBottom: 14 }}>{para}</p>)}
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            <button style={{ flex: 1, background: 'linear-gradient(135deg,#818cf8,#c084fc)', border: 'none', borderRadius: 10, padding: '10px 0', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>🔖 Save Article</button>
            <button style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, padding: '10px 18px', color: '#fff', fontSize: 14, cursor: 'pointer' }}>📤 Share</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogHome() {
  const [selected, setSelected] = useState(null);
  const [tag, setTag] = useState('All');
  const tags = ['All', 'Design', 'Technology', 'Culture', 'Travel', 'Science', 'Food', 'Health', 'Finance', 'Environment'];
  const filtered = tag === 'All' ? ARTICLES : ARTICLES.filter(a => a.tag === tag);
  const featured = ARTICLES[0];

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}.ac:hover{transform:translateY(-4px)!important;border-color:rgba(129,140,248,0.5)!important}`}</style>
      <BlogNav />

      {/* Featured */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 0' }}>
        <div onClick={() => setSelected(featured)} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, overflow: 'hidden', cursor: 'pointer', marginBottom: 48 }}>
          <div style={{ height: 340, overflow: 'hidden' }}>
            <img src={featured.img} alt={featured.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
          </div>
          <div style={{ padding: '36px 32px 36px 0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ display: 'inline-block', background: 'rgba(129,140,248,0.15)', border: '1px solid rgba(129,140,248,0.4)', borderRadius: 6, padding: '3px 12px', fontSize: 11, fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>⭐ Featured</span>
            <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.3, marginBottom: 12 }}>{featured.title}</h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.65, marginBottom: 20 }}>{featured.excerpt}</p>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>✍️ {featured.author} · {featured.readTime} read</div>
          </div>
        </div>

        {/* Tag filters */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
          {tags.map(t => <button key={t} onClick={() => setTag(t)} style={{ background: tag === t ? 'rgba(129,140,248,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${tag === t ? 'rgba(129,140,248,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '5px 14px', fontSize: 13, color: tag === t ? '#818cf8' : 'rgba(255,255,255,0.5)', cursor: 'pointer', fontWeight: tag === t ? 700 : 400, transition: 'all 0.2s' }}>{t}</button>)}
        </div>

        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 20, letterSpacing: '-0.02em' }}>Latest Stories <span style={{ fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.4)' }}>({filtered.length})</span></h2>

        {/* Article grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 20, paddingBottom: 80 }}>
          {filtered.map((a, i) => (
            <div key={a.id} className="ac" onClick={() => setSelected(a)} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s' }}>
              <div style={{ height: 180, overflow: 'hidden' }}>
                <img src={a.img} alt={a.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }} />
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <span style={{ display: 'inline-block', background: `${TAG_COLORS[a.tag] || '#818cf8'}20`, borderRadius: 4, padding: '2px 8px', fontSize: 11, fontWeight: 700, color: TAG_COLORS[a.tag] || '#818cf8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{a.tag}</span>
                <h3 style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.4, marginBottom: 8 }}>{a.title}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.5, marginBottom: 10 }}>{a.excerpt.slice(0, 80)}...</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
                  <span>{a.author}</span><span>{a.readTime} read</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && <DetailModal article={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
