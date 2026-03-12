import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogNav from './BlogNav';

export default function BlogLogin() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [done, setDone] = useState(false);
  const upd = k => e => setForm({ ...form, [k]: e.target.value });
  const submit = e => { e.preventDefault(); setDone(true); };

  const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10, padding: '12px 16px', color: '#fff', fontSize: 15, outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s' };

  return (
    <div style={{ background: 'linear-gradient(135deg,#0f0c29,#302b63)', minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Inter',sans-serif", color: '#fff' }}>
      <style>{`a{text-decoration:none;color:inherit}*{box-sizing:border-box;margin:0;padding:0}input:focus{border-color:rgba(129,140,248,0.6)!important;box-shadow:0 0 0 3px rgba(129,140,248,0.1)}`}</style>
      <BlogNav />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 22, padding: '40px 44px', width: '100%', maxWidth: 420, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
          {done ? (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 56, marginBottom: 20 }}>✅</div>
              <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>{tab === 'login' ? 'Welcome back!' : 'Account created!'}</h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, marginBottom: 24 }}>You're now signed in to Chronicle.</p>
              <Link to="/blog-website/home" style={{ display: 'block', background: 'linear-gradient(135deg,#818cf8,#c084fc)', borderRadius: 10, padding: '12px 24px', fontWeight: 700, fontSize: 15, textAlign: 'center' }}>Read Chronicle →</Link>
            </div>
          ) : (
            <>
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 6 }}>{tab === 'login' ? 'Welcome back' : 'Join Chronicle'}</h2>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14 }}>{tab === 'login' ? 'Sign in to your account' : 'Create your free account'}</p>
              </div>
              <div style={{ display: 'flex', background: 'rgba(255,255,255,0.07)', borderRadius: 10, padding: 4, marginBottom: 26 }}>
                {['login', 'register'].map(t => <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '8px 0', background: tab === t ? 'rgba(129,140,248,0.3)' : 'transparent', border: tab === t ? '1px solid rgba(129,140,248,0.5)' : '1px solid transparent', borderRadius: 8, color: tab === t ? '#818cf8' : 'rgba(255,255,255,0.5)', fontWeight: 700, fontSize: 13, cursor: 'pointer', transition: 'all 0.2s' }}>{t === 'login' ? 'Sign In' : 'Register'}</button>)}
              </div>
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {tab === 'register' && <input style={inputStyle} placeholder="Full name" value={form.name} onChange={upd('name')} required />}
                <input style={inputStyle} type="email" placeholder="Email address" value={form.email} onChange={upd('email')} required />
                <input style={inputStyle} type="password" placeholder="Password" value={form.password} onChange={upd('password')} required />
                {tab === 'login' && <div style={{ textAlign: 'right', marginTop: -6 }}><span style={{ fontSize: 13, color: '#818cf8', cursor: 'pointer' }}>Forgot password?</span></div>}
                <button type="submit" style={{ background: 'linear-gradient(135deg,#818cf8,#c084fc)', border: 'none', borderRadius: 10, padding: '13px 0', color: '#fff', fontSize: 15, fontWeight: 800, cursor: 'pointer', marginTop: 6, letterSpacing: '0.01em' }}>{tab === 'login' ? 'Sign In' : 'Create Account'}</button>
              </form>
              <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
                By continuing you agree to Chronicle's <span style={{ color: '#818cf8' }}>Terms</span> and <span style={{ color: '#818cf8' }}>Privacy Policy</span>.
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
