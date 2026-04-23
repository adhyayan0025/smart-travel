'use client';
import React, { useState } from 'react';
import { useTravelStore } from '@/store/travelStore';
import { X, Mail, Lock, User, Eye, EyeOff, Plane } from 'lucide-react';

export function LoginModal() {
  const { setShowLoginModal, login, setShowRegisterModal, addToast } = useTravelStore();
  const [email, setEmail] = useState('adhya@smarttravel.com');
  const [password, setPassword] = useState('password123');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    login({
      id: 'u1', name: 'Adhya Sharma', email,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=adhya',
      role: email.includes('admin') ? 'admin' : 'user',
      joinDate: '2024-01-15', bookings: 3
    });
    setLoading(false);
    addToast({ type: 'success', message: '👋 Welcome back, Adhya!' });
  };

  return (
    <div className="overlay" onClick={() => setShowLoginModal(false)}>
      <div className="modal" style={{ maxWidth: '420px' }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '32px' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #2563EB, #10B981)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', boxShadow: '0 8px 24px rgba(37,99,235,0.3)' }}>
              <Plane size={24} color="white" />
            </div>
            <h2 style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '24px', marginBottom: '4px' }}>Welcome back</h2>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Sign in to continue your journey</p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>Email Address</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Mail size={16} color="#9ca3af" style={{ position: 'absolute', left: '14px' }} />
                <input className="input" style={{ paddingLeft: '42px' }} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>Password</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={16} color="#9ca3af" style={{ position: 'absolute', left: '14px' }} />
                <input className="input" style={{ paddingLeft: '42px', paddingRight: '42px' }} type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '14px', background: 'none', border: 'none', cursor: 'pointer' }}>
                  {showPw ? <EyeOff size={16} color="#9ca3af" /> : <Eye size={16} color="#9ca3af" />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" style={{ fontSize: '13px', color: '#2563EB', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>Forgot password?</button>
            </div>

            <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: 'center', padding: '14px', fontSize: '15px' }}>
              {loading ? <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin-slow 0.8s linear infinite' }} />
                Signing in...
              </span> : 'Sign In'}
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#9ca3af', fontSize: '13px' }}>
              <div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />or<div style={{ flex: 1, height: '1px', background: '#e5e7eb' }} />
            </div>

            {/* Demo accounts */}
            <div style={{ background: '#f9fafb', borderRadius: '10px', padding: '14px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#374151', marginBottom: '8px' }}>🔑 Demo Accounts</div>
              {[
                { label: 'User', email: 'adhya@smarttravel.com', pw: 'password123' },
                { label: 'Admin', email: 'admin@smarttravel.com', pw: 'admin123' },
              ].map(acc => (
                <button key={acc.label} type="button"
                  onClick={() => { setEmail(acc.email); setPassword(acc.pw); }}
                  style={{
                    width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '8px 10px', borderRadius: '8px', border: '1px solid #e5e7eb',
                    background: 'white', cursor: 'pointer', fontSize: '12px', marginBottom: '4px',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#2563EB')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
                >
                  <span style={{ fontWeight: 600, color: '#374151' }}>{acc.label}</span>
                  <span style={{ color: '#9ca3af' }}>{acc.email}</span>
                </button>
              ))}
            </div>

            <p style={{ textAlign: 'center', fontSize: '14px', color: '#6b7280' }}>
              Don't have an account?{' '}
              <button type="button" onClick={() => { setShowLoginModal(false); setShowRegisterModal(true); }}
                style={{ color: '#2563EB', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>
                Sign up free
              </button>
            </p>
          </form>
        </div>
        <button onClick={() => setShowLoginModal(false)}
          style={{ position: 'absolute', top: '16px', right: '16px', width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <X size={16} color="#6b7280" />
        </button>
      </div>
    </div>
  );
}

export function RegisterModal() {
  const { setShowRegisterModal, login, setShowLoginModal, addToast } = useTravelStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    login({
      id: 'u' + Date.now(), name, email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      role: 'user', joinDate: new Date().toISOString().slice(0, 10), bookings: 0
    });
    setLoading(false);
    addToast({ type: 'success', message: `🎉 Welcome to SmartTravel, ${name}!` });
  };

  return (
    <div className="overlay" onClick={() => setShowRegisterModal(false)}>
      <div className="modal" style={{ maxWidth: '420px' }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, #10B981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', boxShadow: '0 8px 24px rgba(16,185,129,0.3)' }}>
              <User size={24} color="white" />
            </div>
            <h2 style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '24px', marginBottom: '4px' }}>Create Account</h2>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>Join 50,000+ smart travelers today</p>
          </div>

          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>Full Name</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <User size={16} color="#9ca3af" style={{ position: 'absolute', left: '14px' }} />
                <input className="input" style={{ paddingLeft: '42px' }} value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" required />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>Email</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Mail size={16} color="#9ca3af" style={{ position: 'absolute', left: '14px' }} />
                <input className="input" style={{ paddingLeft: '42px' }} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" required />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>Password</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Lock size={16} color="#9ca3af" style={{ position: 'absolute', left: '14px' }} />
                <input className="input" style={{ paddingLeft: '42px' }} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min. 8 characters" required minLength={8} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', padding: '2px 0' }}>
              <input type="checkbox" id="terms" required style={{ marginTop: '3px', accentColor: '#2563EB', flexShrink: 0 }} />
              <label htmlFor="terms" style={{ fontSize: '13px', color: '#6b7280' }}>
                I agree to the <span style={{ color: '#2563EB', cursor: 'pointer', fontWeight: 600 }}>Terms of Service</span> and <span style={{ color: '#2563EB', cursor: 'pointer', fontWeight: 600 }}>Privacy Policy</span>
              </label>
            </div>

            <button type="submit" className="btn-secondary" disabled={loading} style={{ justifyContent: 'center', padding: '14px', fontSize: '15px', marginTop: '4px' }}>
              {loading ? <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin-slow 0.8s linear infinite' }} />
                Creating account...
              </span> : 'Create Account'}
            </button>

            <p style={{ textAlign: 'center', fontSize: '14px', color: '#6b7280' }}>
              Already have an account?{' '}
              <button type="button" onClick={() => { setShowRegisterModal(false); setShowLoginModal(true); }}
                style={{ color: '#2563EB', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>
                Sign in
              </button>
            </p>
          </form>
        </div>
        <button onClick={() => setShowRegisterModal(false)}
          style={{ position: 'absolute', top: '16px', right: '16px', width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <X size={16} color="#6b7280" />
        </button>
      </div>
    </div>
  );
}
