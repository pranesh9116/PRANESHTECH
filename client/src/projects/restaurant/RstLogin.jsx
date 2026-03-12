import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RstNav from './RstNav';

export default function RstLogin() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [done, setDone] = useState(false);
  const upd = k => e => setForm({ ...form, [k]: e.target.value });
  const iStyle = { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 15, outline: 'none', fontFamily: 'inherit' };
  return (
    <div style={{ background: '#0c0800', minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Inter',sans-serif", color: '#fff' }}>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}a{text-decoration:none;color:inherit}`}</style>
      <RstNav />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)', border: '1px solid rgba(245,158,11,0.15)', borderRadius: 22, padding: '40px 44px', width: '100%', maxWidth: 420, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
          {done ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>🔥</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Welcome{tab === 'register' ? '!' : ' back!'}</h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 22 }}>You've earned 50 loyalty points. Enjoy your next visit.</p>
              <Link to="/restaurant" style={{ display: 'block', background: 'linear-gradient(135deg,#f59e0b,#d97706)', borderRadius: 10, padding: '12px 0', fontWeight: 800, fontSize: 15, color: '#000', textAlign: 'center' }}>Back to Ember & Oak</Link>
            </div>
          ) : (
            <>
              <div style={{ textAlign: 'center', marginBottom: 26 }}>
                <h2 style={{ fontSize: 24, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 5 }}>{tab === 'login' ? 'Welcome back' : 'Join us'}</h2>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>{tab === 'login' ? 'Sign in to your account' : 'Create your loyalty account'}</p>
              </div>
              <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: 10, padding: 4, marginBottom: 24 }}>
                {['login', 'register'].map(t => <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '8px 0', background: tab === t ? 'rgba(245,158,11,0.25)' : 'transparent', border: tab === t ? '1px solid rgba(245,158,11,0.5)' : '1px solid transparent', borderRadius: 8, color: tab === t ? '#f59e0b' : 'rgba(255,255,255,0.5)', fontWeight: tab === t ? 700 : 400, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>{t === 'login' ? 'Sign In' : 'Register'}</button>)}
              </div>
              <form onSubmit={e => { e.preventDefault(); setDone(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                {tab === 'register' && <input style={iStyle} placeholder="Full name" value={form.name} onChange={upd('name')} required />}
                <input style={iStyle} type="email" placeholder="Email address" value={form.email} onChange={upd('email')} required />
                <input style={iStyle} type="password" placeholder="Password" value={form.password} onChange={upd('password')} required />
                <button type="submit" style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)', border: 'none', borderRadius: 10, padding: '13px 0', color: '#000', fontSize: 15, fontWeight: 800, cursor: 'pointer', marginTop: 6 }}>{tab === 'login' ? 'Sign In' : 'Create Account'}</button>
              </form>
              {tab === 'login' && <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.35)', marginTop: 16 }}>Don't have an account? <button onClick={() => setTab('register')} style={{ background: 'none', border: 'none', color: '#f59e0b', fontWeight: 700, cursor: 'pointer', fontSize: 13 }}>Register</button></p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
