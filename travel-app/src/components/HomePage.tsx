'use client';
import React, { useState } from 'react';
import { useTravelStore } from '@/store/travelStore';
import { Search, MapPin, Star, TrendingUp, ChevronDown, Plane, Shield, Headphones, Award } from 'lucide-react';

const CATEGORIES = ['All', 'Beach', 'Adventure', 'Cultural', 'Luxury'];
const DESTINATIONS = [
  { name: 'Bali', country: 'Indonesia', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80', trips: 24 },
  { name: 'Switzerland', country: 'Europe', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80', trips: 18 },
  { name: 'Rajasthan', country: 'India', img: 'https://images.unsplash.com/photo-1599661046827-dacf86de80b4?w=400&q=80', trips: 31 },
  { name: 'Maldives', country: 'South Asia', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&q=80', trips: 12 },
  { name: 'Japan', country: 'Asia', img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80', trips: 22 },
  { name: 'Greece', country: 'Europe', img: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400&q=80', trips: 16 },
];

export default function HomePage() {
  const { setSearchQuery, setSelectedCategory, setActivePage, filteredPackages, searchQuery } = useTravelStore();
  const [localSearch, setLocalSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setActivePage('packages');
  };

  return (
    <div>
      {/* HERO */}
      <section className="hero-gradient" style={{ padding: '100px 0 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.07,
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ position: 'absolute', bottom: '-150px', left: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(16,185,129,0.12)' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
            <div className="animate-fade-in-down" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '99px', padding: '8px 18px', marginBottom: '28px' }}>
              <Star size={14} fill="#F59E0B" color="#F59E0B" />
              <span style={{ color: 'white', fontSize: '13px', fontWeight: 600 }}>Rated #1 AI Travel Platform in India</span>
            </div>

            <h1 className="animate-fade-in-up" style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '20px' }}>
              Explore the World with
              <span style={{ display: 'block', background: 'linear-gradient(135deg, #F59E0B, #10B981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                AI-Powered Travel
              </span>
            </h1>

            <p className="animate-fade-in delay-200" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '18px', marginBottom: '40px', lineHeight: 1.7 }}>
              Discover 500+ handpicked destinations. Smart recommendations, instant booking, unforgettable memories.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="animate-fade-in-up delay-300">
              <div className="glass" style={{ borderRadius: '16px', padding: '8px', display: 'flex', gap: '8px', maxWidth: '620px', margin: '0 auto' }}>
                <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <Search size={18} color="rgba(255,255,255,0.6)" style={{ position: 'absolute', left: '14px' }} />
                  <input
                    value={localSearch}
                    onChange={e => setLocalSearch(e.target.value)}
                    placeholder="Search destinations, packages..."
                    style={{
                      width: '100%', padding: '14px 14px 14px 44px', borderRadius: '10px',
                      border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white',
                      fontSize: '15px', outline: 'none'
                    }}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ padding: '14px 28px', borderRadius: '10px', whiteSpace: 'nowrap' }}>
                  Search Trips
                </button>
              </div>
            </form>

            {/* Quick stats */}
            <div className="animate-fade-in delay-400" style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '48px', flexWrap: 'wrap' }}>
              {[{ n: '50K+', l: 'Happy Travelers' }, { n: '500+', l: 'Destinations' }, { n: '4.9★', l: 'Avg Rating' }, { n: '24/7', l: 'Support' }].map(s => (
                <div key={s.n} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '28px', fontWeight: 900, color: 'white', fontFamily: 'Poppins' }}>{s.n}</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 500 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="badge badge-blue" style={{ marginBottom: '12px' }}><TrendingUp size={12} /> Trending Now</div>
            <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '12px' }}>Popular Destinations</h2>
            <p style={{ color: '#6b7280', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>
              Explore our most-loved destinations, curated by thousands of travelers
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {DESTINATIONS.map((dest, i) => (
              <div key={dest.name}
                onClick={() => { setSearchQuery(dest.name); setActivePage('packages'); }}
                className="animate-fade-in-up"
                style={{
                  animationDelay: `${i * 80}ms`, opacity: 0,
                  position: 'relative', borderRadius: '16px', overflow: 'hidden',
                  height: '200px', cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,0,0,0.12)'
                }}
              >
                <img src={dest.img} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }} />
                <div style={{ position: 'absolute', bottom: '14px', left: '14px', right: '14px' }}>
                  <div style={{ color: 'white', fontWeight: 700, fontSize: '18px', fontFamily: 'Poppins' }}>{dest.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={11} />{dest.country}
                    </div>
                    <div style={{ color: '#10B981', fontWeight: 700, fontSize: '12px' }}>{dest.trips} trips</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY QUICK FILTER */}
      <section style={{ background: 'white', padding: '48px 0', borderTop: '1px solid #f3f4f6', borderBottom: '1px solid #f3f4f6' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '30px', fontWeight: 800, marginBottom: '8px' }}>Browse by Category</h2>
            <p style={{ color: '#6b7280' }}>Find your perfect travel style</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {[
              { id: 'Beach', emoji: '🏖️', desc: 'Sun & Sand' },
              { id: 'Adventure', emoji: '🧗', desc: 'Thrills & Treks' },
              { id: 'Cultural', emoji: '🏛️', desc: 'Heritage & Art' },
              { id: 'Luxury', emoji: '💎', desc: 'Premium Stays' },
              { id: 'All', emoji: '🌍', desc: 'View All' },
            ].map(cat => (
              <button key={cat.id}
                onClick={() => { setSelectedCategory(cat.id); setActivePage('packages'); }}
                style={{
                  padding: '20px 28px', borderRadius: '16px', border: '1.5px solid #e5e7eb',
                  background: 'white', cursor: 'pointer', textAlign: 'center',
                  transition: 'all 0.25s', minWidth: '130px'
                }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = '#2563EB'; el.style.background = '#eff6ff'; el.style.transform = 'translateY(-4px)'; el.style.boxShadow = '0 8px 24px rgba(37,99,235,0.15)'; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = '#e5e7eb'; el.style.background = 'white'; el.style.transform = 'translateY(0)'; el.style.boxShadow = 'none'; }}
              >
                <div style={{ fontSize: '36px', marginBottom: '8px' }}>{cat.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: '14px', color: '#111827' }}>{cat.id}</div>
                <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>{cat.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #f9fafb, #eff6ff)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '12px' }}>Why Choose SmartTravel?</h2>
            <p style={{ color: '#6b7280', fontSize: '16px' }}>Enterprise-grade travel platform built for every traveler</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {[
              { icon: Plane, title: 'Curated Packages', desc: '500+ handpicked destinations reviewed by travel experts', color: '#2563EB', bg: '#dbeafe' },
              { icon: Shield, title: 'Safe & Secure', desc: 'SSL-encrypted payments with 100% refund guarantee', color: '#10B981', bg: '#d1fae5' },
              { icon: Headphones, title: '24/7 Support', desc: 'Dedicated travel concierge available round the clock', color: '#F59E0B', bg: '#fef3c7' },
              { icon: Award, title: 'Best Price', desc: 'Price match guarantee — we beat any competitor offer', color: '#8b5cf6', bg: '#ede9fe' },
            ].map(item => (
              <div key={item.title} className="card" style={{ padding: '32px 24px', textAlign: 'center' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <item.icon size={28} color={item.color} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '18px', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #1e3a5f, #2563EB)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '40px', fontWeight: 900, color: 'white', marginBottom: '16px', fontFamily: 'Poppins' }}>
            Ready for Your Next Adventure?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '18px', marginBottom: '36px' }}>
            Join 50,000+ travelers who found their dream trips on SmartTravel
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button onClick={() => setActivePage('packages')} className="btn-secondary" style={{ padding: '14px 32px', fontSize: '16px' }}>
              Explore Packages
            </button>
            <button onClick={() => {}} className="btn-outline" style={{ padding: '14px 32px', fontSize: '16px', color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
