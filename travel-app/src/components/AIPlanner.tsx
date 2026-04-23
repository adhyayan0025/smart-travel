'use client';
import React, { useState } from 'react';
import { useTravelStore } from '@/store/travelStore';
import {
  Sparkles, X, Search, Sliders, MapPin, Star, ArrowRight, Loader2
} from 'lucide-react';

const INTEREST_OPTIONS = [
  { id: 'beach', emoji: '🏖️', label: 'Beach' },
  { id: 'adventure', emoji: '🧗', label: 'Adventure' },
  { id: 'mountains', emoji: '⛰️', label: 'Mountains' },
  { id: 'culture', emoji: '🏛️', label: 'Culture' },
  { id: 'luxury', emoji: '💎', label: 'Luxury' },
  { id: 'food', emoji: '🍜', label: 'Food' },
  { id: 'wildlife', emoji: '🦁', label: 'Wildlife' },
  { id: 'romantic', emoji: '💑', label: 'Romantic' },
];

export default function AIPlanner() {
  const { showAIPanel, setShowAIPanel, runAISearch, aiResults, aiLoading, selectPackage, setShowBookingModal } = useTravelStore();
  const [budget, setBudget] = useState(100000);
  const [interests, setInterests] = useState<string[]>([]);
  const [searched, setSearched] = useState(false);

  if (!showAIPanel) return null;

  const toggleInterest = (id: string) => {
    setInterests(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleSearch = () => {
    setSearched(true);
    runAISearch(budget, interests);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 45,
      display: 'flex', justifyContent: 'flex-end',
      pointerEvents: 'none'
    }}>
      {/* Backdrop */}
      <div
        onClick={() => setShowAIPanel(false)}
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(2px)',
          pointerEvents: 'auto'
        }}
        className="animate-fade-in"
      />

      {/* Panel */}
      <div
        style={{
          position: 'relative', width: '420px', maxWidth: '100vw',
          height: '100vh', background: 'white', overflowY: 'auto',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.15)',
          pointerEvents: 'auto', display: 'flex', flexDirection: 'column'
        }}
        className="animate-slide-right"
      >
        {/* Header */}
        <div style={{
          padding: '28px 24px 20px',
          background: 'linear-gradient(135deg, #1e3a5f 0%, #2563EB 100%)',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '12px',
                  background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Sparkles size={20} color="white" />
                </div>
                <div>
                  <div style={{ color: 'white', fontFamily: 'Poppins', fontWeight: 700, fontSize: '18px' }}>AI Trip Planner</div>
                  <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>Smart recommendations for you</div>
                </div>
              </div>
            </div>
            <button onClick={() => setShowAIPanel(false)}
              style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
              <X size={18} color="white" />
            </button>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px', lineHeight: 1.6, marginTop: '4px' }}>
            Tell me your budget and travel interests. I'll find the perfect packages just for you! ✨
          </p>
        </div>

        {/* Filters */}
        <div style={{ padding: '24px', flex: 1 }}>
          {/* Budget */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <label style={{ fontWeight: 700, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sliders size={15} color="#2563EB" /> Budget (per person)
              </label>
              <span style={{
                fontWeight: 800, fontSize: '18px', color: '#2563EB',
                fontFamily: 'Poppins'
              }}>₹{budget.toLocaleString()}</span>
            </div>
            <input
              type="range" min={5000} max={250000} step={5000}
              value={budget} onChange={e => setBudget(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#2563EB', height: '4px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#9ca3af', marginTop: '4px' }}>
              <span>₹5K</span><span>₹1.25L</span><span>₹2.5L</span>
            </div>
            {/* Budget labels */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
              {[25000, 50000, 100000, 200000].map(b => (
                <button key={b} onClick={() => setBudget(b)}
                  style={{
                    padding: '6px 14px', borderRadius: '99px', border: 'none', cursor: 'pointer',
                    fontSize: '12px', fontWeight: 600,
                    background: budget === b ? '#dbeafe' : '#f3f4f6',
                    color: budget === b ? '#2563EB' : '#6b7280',
                    transition: 'all 0.2s'
                  }}>
                  ₹{b >= 100000 ? (b / 100000) + 'L' : (b / 1000) + 'K'}
                </button>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div style={{ marginBottom: '28px' }}>
            <label style={{ fontWeight: 700, fontSize: '14px', display: 'block', marginBottom: '12px' }}>
              🎯 Travel Interests <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 400 }}>(pick any)</span>
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {INTEREST_OPTIONS.map(opt => (
                <button key={opt.id} onClick={() => toggleInterest(opt.id)}
                  style={{
                    padding: '10px 4px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                    background: interests.includes(opt.id)
                      ? 'linear-gradient(135deg, #dbeafe, #d1fae5)'
                      : '#f9fafb',
                    border: interests.includes(opt.id) ? '2px solid #2563EB' : '2px solid transparent',
                    transition: 'all 0.2s', transform: interests.includes(opt.id) ? 'scale(1.05)' : 'scale(1)'
                  }}>
                  <span style={{ fontSize: '22px' }}>{opt.emoji}</span>
                  <span style={{ fontSize: '10px', fontWeight: 600, color: interests.includes(opt.id) ? '#1d4ed8' : '#6b7280' }}>
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Search Button */}
          <button onClick={handleSearch} className="btn-primary"
            disabled={aiLoading}
            style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '15px', marginBottom: '24px' }}>
            {aiLoading ? (
              <>
                <Loader2 size={18} style={{ animation: 'spin-slow 0.8s linear infinite' }} />
                Finding perfect trips...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Find My Perfect Trip
              </>
            )}
          </button>

          {/* Results */}
          {searched && !aiLoading && (
            <div className="animate-fade-in-up">
              <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                ✨ {aiResults.length} trips found for you
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '16px' }}>
                Sorted by best match & rating
              </div>
              {aiResults.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px 16px', color: '#6b7280' }}>
                  <div style={{ fontSize: '40px', marginBottom: '12px' }}>😔</div>
                  <div style={{ fontWeight: 600 }}>No trips found</div>
                  <div style={{ fontSize: '13px', marginTop: '4px' }}>Try increasing your budget or changing interests</div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {aiResults.map(pkg => (
                    <div key={pkg.id} style={{
                      border: '1.5px solid #e5e7eb', borderRadius: '14px', overflow: 'hidden',
                      cursor: 'pointer', transition: 'all 0.2s'
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2563EB'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(37,99,235,0.1)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#e5e7eb'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
                    >
                      <div style={{ display: 'flex', gap: '0' }}>
                        <img src={pkg.image} alt={pkg.name} style={{ width: '90px', objectFit: 'cover', flexShrink: 0 }} />
                        <div style={{ padding: '12px', flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>{pkg.name}</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: '#6b7280', marginBottom: '6px' }}>
                            <MapPin size={11} />{pkg.location} · {pkg.duration}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                              <span style={{ fontWeight: 800, color: '#2563EB', fontSize: '15px' }}>₹{pkg.price.toLocaleString()}</span>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '11px', color: '#f59e0b' }}>
                                <Star size={11} fill="#f59e0b" /> {pkg.rating}
                              </div>
                            </div>
                            <button onClick={() => { selectPackage(pkg); setShowBookingModal(true); setShowAIPanel(false); }}
                              style={{
                                padding: '7px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                                background: 'linear-gradient(135deg, #2563EB, #1d4ed8)', color: 'white',
                                fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px'
                              }}>
                              Book <ArrowRight size={11} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
