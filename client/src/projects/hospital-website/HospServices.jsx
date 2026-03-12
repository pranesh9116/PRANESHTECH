import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HospNav from './HospNav';

const DEPTS = [
  { id: 1, icon: '🫀', name: 'Cardiology', desc: 'Heart health, angioplasty, electrophysiology and interventional procedures.', wait: '2–3 days', doctors: 12, beds: 48, rating: 4.9, head: 'Dr. Arjun Mehta', patients: 18400, specialties: ['Interventional Cardiology', 'Electrophysiology', 'Heart Failure', 'Valve Disease'] },
  { id: 2, icon: '🧠', name: 'Neurology', desc: 'Stroke, epilepsy, Parkinson\'s, MS and complex neuro disorders.', wait: '4–5 days', doctors: 8, beds: 36, rating: 4.8, head: 'Dr. Priya Shenoy', patients: 12600, specialties: ['Stroke Unit', 'Epilepsy', 'Movement Disorders', 'Memory Clinic'] },
  { id: 3, icon: '🦴', name: 'Orthopaedics', desc: 'Joint replacement, sports medicine, spine surgery and trauma care.', wait: '3–4 days', doctors: 15, beds: 60, rating: 4.7, head: 'Dr. Rajiv Kapoor', patients: 22100, specialties: ['Joint Replacement', 'Spine Surgery', 'Sports Medicine', 'Trauma'] },
  { id: 4, icon: '👁️', name: 'Ophthalmology', desc: 'LASIK, cataract, glaucoma and retinal care with femtosecond technology.', wait: '1–2 days', doctors: 10, beds: 24, rating: 4.8, head: 'Dr. Sumedha Rao', patients: 31000, specialties: ['LASIK/SMILE', 'Cataract Surgery', 'Glaucoma', 'Retina & Vitreous'] },
  { id: 5, icon: '🫁', name: 'Pulmonology', desc: 'COPD, asthma, ILD, sleep apnoea and bronchoscopic interventions.', wait: '2–3 days', doctors: 7, beds: 30, rating: 4.6, head: 'Dr. Farida Khan', patients: 9800, specialties: ['COPD Management', 'Asthma', 'Sleep Medicine', 'Bronchoscopy'] },
  { id: 6, icon: '🩸', name: 'Haematology', desc: 'Blood cancers, bone marrow transplant, coagulation and haemophilia.', wait: '2–4 days', doctors: 6, beds: 28, rating: 4.9, head: 'Dr. Suresh Pillai', patients: 7200, specialties: ['Bone Marrow Transplant', 'Leukaemia', 'Lymphoma', 'Haemophilia'] },
  { id: 7, icon: '🍼', name: 'Paediatrics', desc: 'Neonatal ICU, paediatric emergency, vaccines and child development.', wait: '1 day', doctors: 14, beds: 55, rating: 4.9, head: 'Dr. Ananya Ghosh', patients: 27000, specialties: ['Neonatal ICU', 'Paediatric Emergency', 'Child Development', 'Paediatric Surgery'] },
  { id: 8, icon: '🧬', name: 'Oncology', desc: 'Medical, surgical and radiation oncology with tumour board review.', wait: '3–5 days', doctors: 18, beds: 80, rating: 4.8, head: 'Dr. Vikas Nair', patients: 11300, specialties: ['Medical Oncology', 'Radiation Therapy', 'Surgical Oncology', 'Palliative Care'] },
  { id: 9, icon: '🦷', name: 'Dental & Maxillofacial', desc: 'Implants, orthodontics, jaw surgery and cosmetic dentistry.', wait: '1–2 days', doctors: 9, beds: 18, rating: 4.7, head: 'Dr. Meena Joshi', patients: 15400, specialties: ['Dental Implants', 'Orthodontics', 'Maxillofacial Surgery', 'Cosmetic Dentistry'] },
  { id: 10, icon: '🧪', name: 'Gastroenterology', desc: 'Endoscopy, liver disease, IBD, pancreatology and bariatric support.', wait: '2–3 days', doctors: 9, beds: 36, rating: 4.7, head: 'Dr. Ravi Shankar', patients: 16700, specialties: ['Endoscopy', 'Liver Disease', 'IBD', 'Bariatric Support'] },
  { id: 11, icon: '🧖', name: 'Dermatology', desc: 'Acne, psoriasis, hair loss, vitiligo and cosmetic skin procedures.', wait: '1–2 days', doctors: 7, beds: 16, rating: 4.6, head: 'Dr. Lakshmi Iyer', patients: 24000, specialties: ['Medical Dermatology', 'Cosmetic Procedures', 'Hair Restoration', 'Laser Treatments'] },
  { id: 12, icon: '🏥', name: 'Emergency Medicine', desc: '24/7 trauma bay, advanced life support and rapid diagnostic pathways.', wait: 'Walk-in', doctors: 20, beds: 40, rating: 4.9, head: 'Dr. Kiran Bhat', patients: 45000, specialties: ['Level 1 Trauma', 'Cardiac Emergency', 'Stroke Protocol', 'Paediatric Emergency'] },
];

function DeptDetail({ dept, onClose }) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', overflowY: 'auto', padding: '30px 20px' }}>
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: 680, margin: '0 auto', background: '#060d1a', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ background: 'linear-gradient(135deg,rgba(56,189,248,0.15),rgba(99,102,241,0.1))', padding: '32px 32px 24px', borderBottom: '1px solid rgba(56,189,248,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 16 }}>
            <span style={{ fontSize: 52 }}>{dept.icon}</span>
            <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%', width: 34, height: 34, color: '#fff', cursor: 'pointer' }}>✕</button>
          </div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: '#fff', marginBottom: 8 }}>{dept.name}</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.6 }}>{dept.desc}</p>
        </div>
        <div style={{ padding: '24px 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
            {[['👨‍⚕️', dept.doctors + ' Doctors'], ['🛏️', dept.beds + ' Beds'], ['⭐', dept.rating + ' Rating'], ['⏱️', dept.wait + ' Wait'], ['👥', dept.patients.toLocaleString() + ' Patients'], ['🏆', 'NABH Accredited']].map(([icon, val], i) => (
              <div key={i} style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.15)', borderRadius: 10, padding: '12px 14px', textAlign: 'center' }}>
                <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#38bdf8' }}>{val}</div>
              </div>
            ))}
          </div>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#38bdf8', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Specialities</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {dept.specialties.map(s => <span key={s} style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.25)', borderRadius: 20, padding: '4px 12px', fontSize: 12, color: '#7dd3fc' }}>{s}</span>)}
          </div>
          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '14px 18px', marginBottom: 20 }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>Department Head</p>
            <p style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{dept.head}</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{ flex: 1, background: 'linear-gradient(135deg,#38bdf8,#0ea5e9)', border: 'none', borderRadius: 10, padding: '11px 0', color: '#000', fontWeight: 800, cursor: 'pointer' }}>Book Appointment</button>
            <button style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: 10, padding: '11px 18px', color: '#38bdf8', fontWeight: 700, cursor: 'pointer' }}>📞 Call</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HospServices() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [hov, setHov] = useState(null);
  const filtered = DEPTS.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.desc.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ background: '#060d1a', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <HospNav />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '52px 24px 80px' }}>
        <div style={{ marginBottom: 40 }}>
          <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 10 }}>Our Medical Services</h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 24 }}>Click any department card to view doctors, specialties and book an appointment.</p>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search departments…" style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.25)', borderRadius: 10, padding: '10px 16px', color: '#fff', fontSize: 14, width: '100%', maxWidth: 400, outline: 'none' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 18 }}>
          {filtered.map((d, i) => (
            <div key={d.id} onClick={() => setSelected(d)} style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${hov === i ? 'rgba(56,189,248,0.5)' : 'rgba(56,189,248,0.12)'}`, borderRadius: 16, padding: '22px', cursor: 'pointer', transition: 'all 0.25s', transform: hov === i ? 'translateY(-4px)' : 'none' }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              <div style={{ fontSize: 38, marginBottom: 12 }}>{d.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>{d.name}</h3>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.55, marginBottom: 14 }}>{d.desc.slice(0, 80)}...</p>
              <div style={{ display: 'flex', gap: 10, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 14 }}>
                <span>👨‍⚕️ {d.doctors} docs</span><span>⏱️ {d.wait}</span><span>⭐ {d.rating}</span>
              </div>
              <span style={{ fontSize: 13, color: '#38bdf8', fontWeight: 600 }}>View Department →</span>
            </div>
          ))}
        </div>
      </div>
      {selected && <DeptDetail dept={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
