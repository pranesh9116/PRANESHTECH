import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RENav from './RENav';

export default function REMortgage() {
  const [price, setPrice] = useState(5000000);
  const [down, setDown] = useState(1000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const loan = price - down;
  const monthlyRate = rate / 100 / 12;
  const n = tenure * 12;
  const emi = loan > 0 ? Math.round(loan * monthlyRate * Math.pow(1 + monthlyRate, n) / (Math.pow(1 + monthlyRate, n) - 1)) : 0;
  const totalPayable = emi * n;
  const totalInterest = totalPayable - loan;

  const lStyle = { width: '100%', accentColor: '#60a5fa' };
  return (
    <div style={{ background: '#060c17', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <RENav />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '52px 24px 80px' }}>
        <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 8 }}>Mortgage Calculator</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15, marginBottom: 40 }}>Estimate your monthly repayments in real time.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 30 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {[
              { label: 'Property Price', value: price, set: setPrice, min: 1000000, max: 100000000, step: 100000, fmt: v => `₹${(v / 100000).toFixed(0)}L` },
              { label: 'Down Payment', value: down, set: setDown, min: 0, max: price, step: 50000, fmt: v => `₹${(v / 100000).toFixed(0)}L` },
              { label: 'Interest Rate', value: rate, set: setRate, min: 5, max: 20, step: 0.1, fmt: v => `${v}%` },
              { label: 'Loan Tenure', value: tenure, set: setTenure, min: 1, max: 30, step: 1, fmt: v => `${v} yrs` },
            ].map(({ label, value, set, min, max, step, fmt }) => (
              <div key={label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <label style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{label}</label>
                  <span style={{ fontSize: 15, fontWeight: 800, color: '#a78bfa' }}>{fmt(value)}</span>
                </div>
                <input type="range" style={lStyle} min={min} max={max} step={step} value={value} onChange={e => set(+e.target.value)} />
              </div>
            ))}
          </div>
          <div style={{ background: 'rgba(167,139,250,0.08)', border: '1.5px solid rgba(167,139,250,0.25)', borderRadius: 18, padding: '28px', height: 'fit-content' }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 22, color: 'rgba(255,255,255,0.7)' }}>Monthly EMI</h3>
            <p style={{ fontSize: 42, fontWeight: 900, color: '#a78bfa', marginBottom: 24 }}>₹{emi.toLocaleString()}</p>
            {[['Loan Amount', `₹${loan.toLocaleString()}`], ['Total Interest', `₹${totalInterest.toLocaleString()}`], ['Total Payable', `₹${totalPayable.toLocaleString()}`]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.07)', fontSize: 14 }}>
                <span style={{ color: 'rgba(255,255,255,0.5)' }}>{k}</span>
                <span style={{ fontWeight: 700 }}>{v}</span>
              </div>
            ))}
            <button style={{ width: '100%', background: 'linear-gradient(135deg,#a78bfa,#7c3aed)', border: 'none', borderRadius: 12, padding: '12px 0', color: '#fff', fontWeight: 800, fontSize: 14, cursor: 'pointer', marginTop: 20 }}>Apply for Home Loan</button>
          </div>
        </div>
      </div>
    </div>
  );
}
