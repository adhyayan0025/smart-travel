'use client';
import React from 'react';
import { useTravelStore } from '@/store/travelStore';
import { Calendar, MapPin, Users, CheckCircle, Clock, XCircle, ArrowRight, Package } from 'lucide-react';

const statusStyle: Record<string, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
  confirmed: { bg: '#d1fae5', color: '#065f46', label: 'Confirmed', icon: <CheckCircle size={14} /> },
  pending: { bg: '#fef3c7', color: '#92400e', label: 'Pending', icon: <Clock size={14} /> },
  cancelled: { bg: '#fee2e2', color: '#991b1b', label: 'Cancelled', icon: <XCircle size={14} /> },
};

export default function BookingsPage() {
  const { bookings, cancelBooking, setActivePage, isLoggedIn, setShowLoginModal } = useTravelStore();

  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
        <div style={{ fontSize: '64px' }}>🔐</div>
        <h2 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '24px' }}>Sign in to view bookings</h2>
        <p style={{ color: '#6b7280' }}>Access your trips and booking history</p>
        <button onClick={() => setShowLoginModal(true)} className="btn-primary">Sign In</button>
      </div>
    );
  }

  const active = bookings.filter(b => b.status !== 'cancelled');
  const cancelled = bookings.filter(b => b.status === 'cancelled');

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #2563EB)', padding: '48px 0 64px' }}>
        <div className="container">
          <h1 style={{ color: 'white', fontFamily: 'Poppins', fontWeight: 800, fontSize: '36px', marginBottom: '8px' }}>My Trips</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>{active.length} active booking{active.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '-32px', paddingBottom: '60px' }}>
        {bookings.length === 0 ? (
          <div className="card" style={{ padding: '80px 24px', textAlign: 'center' }}>
            <Package size={64} color="#d1d5db" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontWeight: 700, fontSize: '22px', marginBottom: '8px' }}>No bookings yet</h3>
            <p style={{ color: '#6b7280', marginBottom: '24px' }}>Start planning your next adventure!</p>
            <button onClick={() => setActivePage('packages')} className="btn-primary">
              Explore Packages <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Active */}
            {active.length > 0 && (
              <>
                <h2 style={{ fontWeight: 700, fontSize: '20px', marginTop: '8px' }}>Active Bookings</h2>
                {active.map((b, i) => {
                  const st = statusStyle[b.status];
                  return (
                    <div key={b.id} className="card animate-fade-in-up" style={{ animationDelay: `${i * 80}ms`, opacity: 0, overflow: 'visible' }}>
                      <div style={{ display: 'flex', gap: '0', borderRadius: '16px', overflow: 'hidden' }}>
                        <img src={b.image} alt={b.packageName} style={{ width: '160px', objectFit: 'cover', flexShrink: 0 }} className="hidden sm:block" />
                        <div style={{ padding: '24px', flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                            <div>
                              <div style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '18px', marginBottom: '6px' }}>{b.packageName}</div>
                              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#6b7280' }}>
                                  <MapPin size={13} />{b.location}
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#6b7280' }}>
                                  <Calendar size={13} />{b.date}
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#6b7280' }}>
                                  <Users size={13} />{b.travelers} traveler{b.travelers > 1 ? 's' : ''}
                                </span>
                              </div>
                            </div>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 12px', borderRadius: '99px', background: st.bg, color: st.color, fontSize: '13px', fontWeight: 700 }}>
                              {st.icon}{st.label}
                            </span>
                          </div>

                          <div style={{ height: '1px', background: '#f3f4f6', margin: '16px 0' }} />

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                            <div>
                              <div style={{ fontSize: '12px', color: '#9ca3af' }}>Total Paid</div>
                              <div style={{ fontWeight: 800, fontSize: '22px', color: '#111827', fontFamily: 'Poppins' }}>₹{b.totalPrice.toLocaleString()}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                              <button style={{
                                padding: '9px 18px', borderRadius: '10px', border: '1.5px solid #e5e7eb',
                                background: 'white', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                                color: '#374151', transition: 'all 0.2s'
                              }}>
                                View Details
                              </button>
                              {b.status !== 'cancelled' && (
                                <button onClick={() => cancelBooking(b.id)}
                                  style={{
                                    padding: '9px 18px', borderRadius: '10px', border: '1.5px solid #fecaca',
                                    background: '#fef2f2', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
                                    color: '#ef4444', transition: 'all 0.2s'
                                  }}>
                                  Cancel
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}

            {/* Cancelled */}
            {cancelled.length > 0 && (
              <>
                <h2 style={{ fontWeight: 700, fontSize: '20px', marginTop: '16px', color: '#6b7280' }}>Cancelled</h2>
                {cancelled.map(b => (
                  <div key={b.id} className="card" style={{ opacity: 0.65 }}>
                    <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '16px' }}>{b.packageName}</div>
                        <div style={{ fontSize: '13px', color: '#6b7280' }}>{b.location} · {b.date}</div>
                      </div>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '5px 12px', borderRadius: '99px', background: '#fee2e2', color: '#991b1b', fontSize: '13px', fontWeight: 700 }}>
                        <XCircle size={14} /> Cancelled
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
