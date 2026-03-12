import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EcoNav from './EcoNav';

export default function EcoCheckout() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', address: '', city: '', pin: '', card: '', expiry: '', cvv: '' });
  const upd = k => e => setForm({ ...form, [k]: e.target.value });
  const iStyle = { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 14, outline: 'none', fontFamily: 'inherit' };
  const cartItems = [{ name: 'Slim Fit Chinos – Olive', price: 1599 }, { name: 'Cashews 500g', price: 699 }];
  const subtotal = cartItems.reduce((s, i) => s + i.price, 0);

  return (
    <div style={{ background: '#000814', minHeight: '100vh', color: '#fff', fontFamily: "'Inter',sans-serif" }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <EcoNav />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '48px 24px 80px', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32 }}>
        <div>
          {/* Steps */}
          <div style={{ display: 'flex', gap: 0, marginBottom: 36 }}>
            {['Delivery','Payment','Review'].map((s, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: i + 1 <= step ? '#10b981' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: i + 1 <= step ? '#fff' : 'rgba(255,255,255,0.3)', flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontSize: 14, color: i + 1 === step ? '#10b981' : 'rgba(255,255,255,0.4)', fontWeight: i + 1 === step ? 700 : 400 }}>{s}</span>
                {i < 2 && <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)', marginLeft: 6 }} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>Delivery Address</h2>
              <input style={iStyle} placeholder="Full name" value={form.name} onChange={upd('name')} />
              <input style={iStyle} placeholder="Street address" value={form.address} onChange={upd('address')} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <input style={iStyle} placeholder="City" value={form.city} onChange={upd('city')} />
                <input style={iStyle} placeholder="PIN code" value={form.pin} onChange={upd('pin')} />
              </div>
              <button onClick={() => setStep(2)} style={{ background: 'linear-gradient(135deg,#10b981,#059669)', border: 'none', borderRadius: 12, padding: '13px 0', color: '#fff', fontWeight: 800, fontSize: 15, cursor: 'pointer', marginTop: 8 }}>Continue to Payment →</button>
            </div>
          )}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>Payment</h2>
              <input style={iStyle} placeholder="Card number" value={form.card} onChange={upd('card')} maxLength={19} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <input style={iStyle} placeholder="MM / YY" value={form.expiry} onChange={upd('expiry')} />
                <input style={iStyle} placeholder="CVV" value={form.cvv} onChange={upd('cvv')} maxLength={3} />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12, padding: '13px 0', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}>← Back</button>
                <button onClick={() => setStep(3)} style={{ flex: 2, background: 'linear-gradient(135deg,#10b981,#059669)', border: 'none', borderRadius: 12, padding: '13px 0', color: '#fff', fontWeight: 800, fontSize: 15, cursor: 'pointer' }}>Place Order →</button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div style={{ textAlign: 'center', paddingTop: 32 }}>
              <div style={{ fontSize: 64, marginBottom: 18 }}>🎉</div>
              <h2 style={{ fontSize: 26, fontWeight: 900, marginBottom: 10 }}>Order Placed!</h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, marginBottom: 24 }}>Order #SN-84920 confirmed. Delivery in 2–4 business days.</p>
              <Link to="/ecommerce-website" style={{ display: 'inline-block', background: '#3b82f6', borderRadius: 12, padding: '13px 32px', fontWeight: 800, color: '#fff', fontSize: 15 }}>Continue Shopping</Link>
            </div>
          )}
        </div>
        {/* Order Summary */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 18, padding: '22px', height: 'fit-content' }}>
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 18 }}>Order Summary</h3>
          {cartItems.map((it, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
              <span style={{ color: 'rgba(255,255,255,0.65)' }}>{it.name}</span>
              <span style={{ fontWeight: 700 }}>₹{it.price}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 14, marginTop: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#10b981', marginBottom: 10 }}><span>Shipping</span><span>Free</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 16 }}><span>Total</span><span style={{ color: '#10b981' }}>₹{subtotal}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
