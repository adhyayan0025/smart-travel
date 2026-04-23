'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useTravelStore } from '@/store/travelStore';
import {
  Plane, Menu, X, Bell, User, Search, ChevronDown,
  LogIn, UserPlus, LogOut, LayoutDashboard, Heart, BookOpen,
  Sparkles
} from 'lucide-react';

export default function Navbar() {
  const {
    isLoggedIn, user, activePage, setActivePage,
    setShowLoginModal, setShowRegisterModal, logout,
    bookings, setShowAIPanel, showAIPanel
  } = useTravelStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'packages', label: 'Packages' },
    { id: 'about', label: 'About' },
  ];

  const pendingBookings = bookings.filter(b => b.status === 'confirmed').length;

  return (
    <nav className={`navbar transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>

          {/* Logo */}
          <button
            onClick={() => setActivePage('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #2563EB, #10B981)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(37,99,235,0.35)'
            }}>
              <Plane size={20} color="white" />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '18px', color: '#111827', lineHeight: 1 }}>
                Smart<span style={{ color: '#2563EB' }}>Travel</span>
              </div>
              <div style={{ fontSize: '10px', color: '#6b7280', letterSpacing: '1px', fontWeight: 500 }}>AI POWERED</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="hidden md:flex">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => setActivePage(link.id)}
                style={{
                  padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                  fontWeight: activePage === link.id ? 600 : 500,
                  color: activePage === link.id ? '#2563EB' : '#374151',
                  background: activePage === link.id ? '#dbeafe' : 'transparent',
                  fontSize: '14px', transition: 'all 0.2s'
                }}
              >
                {link.label}
              </button>
            ))}
            {isLoggedIn && (
              <>
                <button
                  onClick={() => setActivePage('bookings')}
                  style={{
                    padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                    fontWeight: activePage === 'bookings' ? 600 : 500,
                    color: activePage === 'bookings' ? '#2563EB' : '#374151',
                    background: activePage === 'bookings' ? '#dbeafe' : 'transparent',
                    fontSize: '14px', transition: 'all 0.2s'
                  }}
                >
                  My Trips
                </button>
                {user?.role === 'admin' && (
                  <button
                    onClick={() => setActivePage('admin')}
                    style={{
                      padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                      fontWeight: activePage === 'admin' ? 600 : 500,
                      color: activePage === 'admin' ? '#2563EB' : '#374151',
                      background: activePage === 'admin' ? '#dbeafe' : 'transparent',
                      fontSize: '14px', transition: 'all 0.2s'
                    }}
                  >
                    Admin
                  </button>
                )}
              </>
            )}
          </div>

          {/* Right Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} ref={profileRef}>

            {/* AI Button */}
            <button
              onClick={() => setShowAIPanel(!showAIPanel)}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '8px 14px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                background: showAIPanel
                  ? 'linear-gradient(135deg, #2563EB, #10B981)'
                  : 'linear-gradient(135deg, #dbeafe, #d1fae5)',
                color: showAIPanel ? 'white' : '#1d4ed8',
                fontWeight: 600, fontSize: '13px',
                boxShadow: showAIPanel ? '0 4px 12px rgba(37,99,235,0.3)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              <Sparkles size={15} />
              <span className="hidden sm:inline">AI Planner</span>
            </button>

            {isLoggedIn ? (
              <>
                {/* Notifications */}
                <div style={{ position: 'relative' }}>
                  <button
                    onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                    style={{
                      position: 'relative', width: '40px', height: '40px', borderRadius: '10px',
                      border: '1.5px solid #e5e7eb', background: 'white', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}
                  >
                    <Bell size={18} color="#374151" />
                    {pendingBookings > 0 && (
                      <span style={{
                        position: 'absolute', top: '6px', right: '6px',
                        width: '8px', height: '8px', borderRadius: '50%',
                        background: '#ef4444', border: '2px solid white'
                      }} />
                    )}
                  </button>

                  {notifOpen && (
                    <div style={{
                      position: 'absolute', right: 0, top: '48px',
                      width: '300px', background: 'white', borderRadius: '14px',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.15)', border: '1px solid #e5e7eb',
                      overflow: 'hidden', zIndex: 100
                    }} className="animate-fade-in-down">
                      <div style={{ padding: '16px', borderBottom: '1px solid #f3f4f6' }}>
                        <div style={{ fontWeight: 700, fontSize: '15px' }}>Notifications</div>
                      </div>
                      {bookings.slice(0, 3).map(b => (
                        <div key={b.id} style={{
                          padding: '12px 16px', display: 'flex', gap: '12px',
                          borderBottom: '1px solid #f9fafb', cursor: 'pointer',
                          transition: 'background 0.2s'
                        }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                        >
                          <div style={{
                            width: '36px', height: '36px', borderRadius: '10px',
                            background: b.status === 'confirmed' ? '#d1fae5' : '#fef3c7',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                          }}>
                            <BookOpen size={16} color={b.status === 'confirmed' ? '#059669' : '#d97706'} />
                          </div>
                          <div>
                            <div style={{ fontSize: '13px', fontWeight: 600 }}>{b.packageName}</div>
                            <div style={{ fontSize: '12px', color: '#6b7280' }}>
                              {b.status === 'confirmed' ? '✅ Confirmed' : '⏳ Pending'} · {b.date}
                            </div>
                          </div>
                        </div>
                      ))}
                      <div style={{ padding: '12px', textAlign: 'center' }}>
                        <button onClick={() => { setActivePage('bookings'); setNotifOpen(false); }}
                          style={{ fontSize: '13px', color: '#2563EB', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}>
                          View all bookings →
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile */}
                <div style={{ position: 'relative' }}>
                  <button
                    onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '6px 10px 6px 6px', borderRadius: '10px',
                      border: '1.5px solid #e5e7eb', background: 'white', cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <img src={user?.avatar} alt="avatar" style={{ width: '28px', height: '28px', borderRadius: '50%' }} />
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#374151' }} className="hidden sm:inline">
                      {user?.name?.split(' ')[0]}
                    </span>
                    <ChevronDown size={14} color="#6b7280" style={{ transform: profileOpen ? 'rotate(180deg)' : '', transition: 'transform 0.2s' }} />
                  </button>

                  {profileOpen && (
                    <div style={{
                      position: 'absolute', right: 0, top: '52px',
                      width: '220px', background: 'white', borderRadius: '14px',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.15)', border: '1px solid #e5e7eb',
                      overflow: 'hidden', zIndex: 100
                    }} className="animate-fade-in-down">
                      <div style={{ padding: '16px', background: 'linear-gradient(135deg, #dbeafe, #d1fae5)', borderBottom: '1px solid #e5e7eb' }}>
                        <div style={{ fontWeight: 700 }}>{user?.name}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>{user?.email}</div>
                        {user?.role === 'admin' && (
                          <span className="badge badge-blue" style={{ marginTop: '6px', fontSize: '11px' }}>ADMIN</span>
                        )}
                      </div>
                      {[
                        { icon: User, label: 'Profile', page: 'profile' },
                        { icon: BookOpen, label: 'My Bookings', page: 'bookings' },
                        { icon: Heart, label: 'Wishlist', page: 'wishlist' },
                        ...(user?.role === 'admin' ? [{ icon: LayoutDashboard, label: 'Admin Dashboard', page: 'admin' }] : []),
                      ].map(item => (
                        <button key={item.page}
                          onClick={() => { setActivePage(item.page); setProfileOpen(false); }}
                          style={{
                            width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                            padding: '12px 16px', border: 'none', background: 'transparent', cursor: 'pointer',
                            fontSize: '14px', color: '#374151', transition: 'background 0.2s'
                          }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                        >
                          <item.icon size={15} color="#6b7280" />
                          {item.label}
                        </button>
                      ))}
                      <div style={{ borderTop: '1px solid #f3f4f6' }}>
                        <button
                          onClick={() => { logout(); setProfileOpen(false); }}
                          style={{
                            width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                            padding: '12px 16px', border: 'none', background: 'transparent', cursor: 'pointer',
                            fontSize: '14px', color: '#ef4444', transition: 'background 0.2s'
                          }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#fef2f2')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                        >
                          <LogOut size={15} color="#ef4444" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => setShowLoginModal(true)} className="btn-outline" style={{ padding: '8px 16px', fontSize: '14px' }}>
                  <LogIn size={15} /> Sign In
                </button>
                <button onClick={() => setShowRegisterModal(true)} className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                  <UserPlus size={15} /> Register
                </button>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                width: '40px', height: '40px', borderRadius: '10px',
                border: '1.5px solid #e5e7eb', background: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div style={{
          background: 'white', borderTop: '1px solid #e5e7eb', padding: '16px 24px 24px'
        }} className="md:hidden animate-fade-in-down">
          {navLinks.map(link => (
            <button key={link.id}
              onClick={() => { setActivePage(link.id); setMobileOpen(false); }}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '12px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                fontWeight: activePage === link.id ? 600 : 400,
                color: activePage === link.id ? '#2563EB' : '#374151',
                background: activePage === link.id ? '#dbeafe' : 'transparent',
                fontSize: '15px', marginBottom: '4px'
              }}
            >
              {link.label}
            </button>
          ))}
          {isLoggedIn && (
            <button onClick={() => { setActivePage('bookings'); setMobileOpen(false); }}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '12px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                fontWeight: 400, color: '#374151', background: 'transparent',
                fontSize: '15px', marginBottom: '4px'
              }}
            >My Trips</button>
          )}
          {!isLoggedIn && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button onClick={() => setShowLoginModal(true)} className="btn-outline" style={{ flex: 1 }}>Sign In</button>
              <button onClick={() => setShowRegisterModal(true)} className="btn-primary" style={{ flex: 1 }}>Register</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
