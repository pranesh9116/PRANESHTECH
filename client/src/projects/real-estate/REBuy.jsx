import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RENav from './RENav';

const LISTINGS = [
  { id: 1, title: '4 BHK Villa, Prestige Lake Ridge', location: 'Whitefield, Bangalore', price: '₹2.8 Cr', priceNum: 28000000, beds: 4, baths: 3, area: '2,400', type: 'Villa', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80', badge: 'Featured', age: 'Ready to Move', floor: 'G+2', parking: 2, facing: 'East', amenities: ['Swimming Pool', 'Gym', 'Clubhouse', 'Security 24x7', 'Power Backup', 'Garden'], agent: 'Ravi Kumar', agentPhone: '+91 98765 43210', desc: 'Stunning 4-bedroom villa in Prestige Lake Ridge with lake-facing views. Italian marble flooring, modular kitchen, and landscaped garden. Gated community with world-class amenities.' },
  { id: 2, title: '3 BHK Apartment, Sobha Galaxy', location: 'Sarjapur Road, Bangalore', price: '₹1.45 Cr', priceNum: 14500000, beds: 3, baths: 2, area: '1,650', type: 'Apartment', img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80', badge: 'Hot', age: 'New', floor: '12th of 24', parking: 1, facing: 'North-East', amenities: ['Rooftop Pool', 'Co-working Space', 'EV Charging', 'Kids Play Area', 'Yoga Deck'], agent: 'Priya Sharma', agentPhone: '+91 87654 32109', desc: 'Premium high-rise apartment with panoramic city views. Floor-to-ceiling windows, smart home automation, and access to Sobha\'s premium amenities. Close to major IT parks.' },
  { id: 3, title: '5 BHK Independent House', location: 'JP Nagar, Bangalore', price: '₹3.2 Cr', priceNum: 32000000, beds: 5, baths: 4, area: '3,100', type: 'Independent House', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80', badge: null, age: '3 Years', floor: 'G+2', parking: 3, facing: 'North', amenities: ['Private Pool', 'Home Theatre', 'Terrace Garden', 'Servants Quarters', 'Solar Panels'], agent: 'Amit Jain', agentPhone: '+91 76543 21098', desc: 'Expansive independent house with private pool in the prime locality of JP Nagar. Perfect for large families — 5 ensuite bedrooms, home theatre, and a 1000 sq ft terrace garden.' },
  { id: 4, title: '2 BHK Flat, Godrej Elements', location: 'Hinjewadi, Pune', price: '₹89 Lakh', priceNum: 8900000, beds: 2, baths: 2, area: '1,050', type: 'Apartment', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80', badge: 'New Launch', age: 'Under Construction', floor: '8th of 20', parking: 1, facing: 'West', amenities: ['Jogging Track', 'Open Air Theatre', 'Cricket Pitch', 'Yoga Lawn', 'Supermarket'], agent: 'Neha Patil', agentPhone: '+91 65432 10987', desc: 'Smartly designed 2BHK in the booming Hinjewadi IT corridor. Ready in Dec 2026 with RERA registration. Excellent investment opportunity with high rental yield potential.' },
  { id: 5, title: '3 BHK Penthouse, DLF One Midtown', location: 'Moti Nagar, Delhi', price: '₹5.5 Cr', priceNum: 55000000, beds: 3, baths: 3, area: '2,800', type: 'Penthouse', img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80', badge: 'Premium', age: 'Ready to Move', floor: '28th (Top)', parking: 2, facing: 'South-West', amenities: ['Private Terrace 800sqft', 'Infinity Pool Access', 'Concierge', 'Jacuzzi', 'Smart Home'], agent: 'Raj Malhotra', agentPhone: '+91 54321 09876', desc: 'Ultra-luxury penthouse on the 28th floor with 270° views of Delhi skyline. Private terrace with plunge pool, Poggenpohl kitchen, and Miele appliances. DLF\'s flagship project.' },
  { id: 6, title: '4 BHK Row House, Amanora', location: 'Hadapsar, Pune', price: '₹2.1 Cr', priceNum: 21000000, beds: 4, baths: 3, area: '2,200', type: 'Row House', img: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=600&q=80', badge: null, age: '2 Years', floor: 'G+1', parking: 2, facing: 'East', amenities: ['Community Park', 'Club Membership', 'CCTV', 'Rainwater Harvesting', 'EV Charger'], agent: 'Sunita Desai', agentPhone: '+91 43210 98765', desc: 'Elegant row house in Amanora Township — Pune\'s finest integrated township. Comes with Amanora Club membership, premium finishes and a private backyard garden.' },
  { id: 7, title: '1 BHK Studio, Prestige Smart City', location: 'Anekal, Bangalore', price: '₹48 Lakh', priceNum: 4800000, beds: 1, baths: 1, area: '650', type: 'Studio', img: 'https://images.unsplash.com/photo-1486304873000-235643847519?w=600&q=80', badge: 'Investment Pick', age: 'Under Construction', floor: '5th of 16', parking: 1, facing: 'East', amenities: ['Co-working Hub', 'Café', 'Gym', 'High-Speed Internet', 'Concierge'], agent: 'Dev Shenoy', agentPhone: '+91 32109 87654', desc: 'Smart studio apartment in the tech-integrated Prestige Smart City. Ideal for young professionals and investors. Expected 8–10% rental yield due to proximity to Electronic City Phase 2.' },
  { id: 8, title: '6 BHK Builder Floor, Vasant Kunj', location: 'Vasant Kunj, Delhi', price: '₹7.8 Cr', priceNum: 78000000, beds: 6, baths: 5, area: '4,500', type: 'Builder Floor', img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80', badge: 'Rare Find', age: '5 Years', floor: 'G+1 Builder Floor', parking: 4, facing: 'North-East', amenities: ['Lift', 'Generator', 'Servants Quarters', 'Store Room', 'Modular Kitchen'], agent: 'Vijay Gupta', agentPhone: '+91 21098 76543', desc: 'Rare GF+1 builder floor spanning an entire plot in South Delhi\'s Vasant Kunj. Immaculate condition with premium fittings. Ideal for large joint families or premium rental.' },
  { id: 9, title: '3 BHK Apartment, Hiranandani Gardens', location: 'Powai, Mumbai', price: '₹4.2 Cr', priceNum: 42000000, beds: 3, baths: 3, area: '1,800', type: 'Apartment', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80', badge: null, age: 'Ready', floor: '18th of 32', parking: 1, facing: 'Lake View', amenities: ['Lake View', 'Township Amenities', 'Market Below', 'Schools Nearby', 'Hospital'], agent: 'Anjali Shah', agentPhone: '+91 10987 65432', desc: 'Lake-facing high-floor apartment in the iconic Hiranandani Gardens township. Unobstructed Powai Lake views. Has Hiranandani Hospital, schools, and IIT Bombay within walking distance.' },
  { id: 10, title: '2 BHK, Brigade Meadows', location: 'Kanakapura Road, Bangalore', price: '₹72 Lakh', priceNum: 7200000, beds: 2, baths: 2, area: '1,150', type: 'Apartment', img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80', badge: 'Best Value', age: 'Ready', floor: '3rd of 14', parking: 1, facing: 'South', amenities: ['Tennis Court', 'Amphitheatre', 'Creche', 'Garden', 'Multipurpose Hall'], agent: 'Kiran Nair', agentPhone: '+91 09876 54321', desc: 'Excellent value apartment in Brigade Meadows — a self-contained township. Vastu-compliant layout, cross-ventilated rooms, and 82+ amenities at residents\' disposal.' },
];

function PropertyModal({ p, onClose }) {
  const [tab, setTab] = useState('overview');
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', overflowY: 'auto', padding: '30px 20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: 820, margin: '0 auto', background: '#060c17', border: '1px solid rgba(96,165,250,0.2)', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ position: 'relative', height: 300 }}>
          <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,#060c17 0%,transparent 60%)' }} />
          <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', width: 36, height: 36, color: '#fff', fontSize: 18, cursor: 'pointer' }}>✕</button>
          {p.badge && <span style={{ position: 'absolute', top: 16, left: 16, background: '#60a5fa', borderRadius: 6, padding: '4px 12px', fontSize: 12, fontWeight: 700, color: '#000' }}>{p.badge}</span>}
        </div>
        <div style={{ padding: '20px 28px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 14 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 900, color: '#fff', marginBottom: 4 }}>{p.title}</h2>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }}>📍 {p.location}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: 24, fontWeight: 900, color: '#60a5fa' }}>{p.price}</p>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{p.type}</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 20 }}>
            <span>🛏️ {p.beds} Beds</span><span>🚿 {p.baths} Baths</span><span>📐 {p.area} sq.ft</span><span>🅿️ {p.parking} Car</span><span>🧭 {p.facing}</span>
          </div>
          <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 18 }}>
            {['overview', 'amenities', 'contact'].map(t => <button key={t} onClick={() => setTab(t)} style={{ padding: '8px 18px', background: 'none', border: 'none', borderBottom: `2px solid ${tab === t ? '#60a5fa' : 'transparent'}`, color: tab === t ? '#60a5fa' : 'rgba(255,255,255,0.4)', fontWeight: tab === t ? 700 : 400, fontSize: 13, cursor: 'pointer', textTransform: 'capitalize' }}>{t}</button>)}
          </div>
          {tab === 'overview' && (
            <div>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
                {[['🏗️', 'Age', p.age], ['🏢', 'Floor', p.floor], ['🌅', 'Facing', p.facing]].map(([ic, lbl, val]) => <div key={lbl} style={{ background: 'rgba(96,165,250,0.07)', borderRadius: 8, padding: '10px 12px' }}><p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>{ic} {lbl}</p><p style={{ fontSize: 13, fontWeight: 700 }}>{val}</p></div>)}
              </div>
            </div>
          )}
          {tab === 'amenities' && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{p.amenities.map(a => <span key={a} style={{ background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.25)', borderRadius: 20, padding: '5px 14px', fontSize: 13, color: '#93c5fd' }}>✓ {a}</span>)}</div>}
          {tab === 'contact' && (
            <div style={{ background: 'rgba(96,165,250,0.07)', borderRadius: 12, padding: '16px 20px' }}>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Listed by</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{p.agent}</p>
              <p style={{ fontSize: 14, color: '#60a5fa' }}>{p.agentPhone}</p>
            </div>
          )}
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button style={{ flex: 1, background: 'linear-gradient(135deg,#60a5fa,#6366f1)', border: 'none', borderRadius: 10, padding: '11px 0', color: '#fff', fontWeight: 800, cursor: 'pointer' }}>Schedule Visit</button>
            <button style={{ background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.3)', borderRadius: 10, padding: '11px 18px', color: '#60a5fa', fontWeight: 700, cursor: 'pointer' }}>💬 Chat</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function REBuy() {
  const [selected, setSelected] = useState(null);
  const [hov, setHov] = useState(null);
  const [filter, setFilter] = useState('All');
  const types = ['All', 'Villa', 'Apartment', 'Penthouse', 'Row House', 'Studio', 'Independent House'];
  const filtered = filter === 'All' ? LISTINGS : LISTINGS.filter(p => p.type === filter);
  return (
    <div style={{ background: '#060c17', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}img{display:block;max-width:100%}`}</style>
      <RENav />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 80px' }}>
        <h1 style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Properties for Sale</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 24 }}>{filtered.length} properties · Click any card to see full details</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
          {types.map(t => <button key={t} onClick={() => setFilter(t)} style={{ background: filter === t ? 'rgba(96,165,250,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${filter === t ? 'rgba(96,165,250,0.5)' : 'rgba(255,255,255,0.1)'}`, borderRadius: 20, padding: '5px 14px', fontSize: 13, color: filter === t ? '#60a5fa' : 'rgba(255,255,255,0.5)', cursor: 'pointer', fontWeight: filter === t ? 700 : 400 }}>{t}</button>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 20 }}>
          {filtered.map((p, i) => (
            <div key={p.id} onClick={() => setSelected(p)} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? 'rgba(96,165,250,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ height: 200, overflow: 'hidden', position: 'relative' }}>
                <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', transform: hov === i ? 'scale(1.05)' : 'scale(1)' }} />
                {p.badge && <span style={{ position: 'absolute', top: 12, left: 12, background: '#60a5fa', borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 700, color: '#000' }}>{p.badge}</span>}
                <span style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,0.7)', borderRadius: 6, padding: '4px 10px', fontSize: 12, fontWeight: 700 }}>{p.type}</span>
              </div>
              <div style={{ padding: '14px 16px 18px' }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, lineHeight: 1.4 }}>{p.title}</h3>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>📍 {p.location}</p>
                <div style={{ display: 'flex', gap: 10, fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>
                  <span>🛏️ {p.beds}</span><span>🚿 {p.baths}</span><span>📐 {p.area} sqft</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 17, fontWeight: 900, color: '#60a5fa' }}>{p.price}</span>
                  <span style={{ fontSize: 12, color: '#60a5fa', fontWeight: 600 }}>View Details →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && <PropertyModal p={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
