'use client';
import React from 'react';
import { useTravelStore } from '@/store/travelStore';
import Navbar from '@/components/Navbar';
import HomePage from '@/components/HomePage';
import PackagesPage from '@/components/PackagesPage';
import BookingsPage from '@/components/BookingsPage';
import AdminDashboard from '@/components/AdminDashboard';
import BookingModal from '@/components/BookingModal';
import { LoginModal, RegisterModal } from '@/components/AuthModals';
import ToastContainer from '@/components/ToastContainer';
import AIPlanner from '@/components/AIPlanner';
import { Plane, Mail, Phone, MapPin, Globe, Share2, Rss, Video } from 'lucide-react';

function Footer() {
  const { setActivePage } = useTravelStore();
  return (
    <footer style={{ background: '#0f172a', color: 'white', padding: '64px 0 32px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '48px' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'linear-gradient(135deg, #2563EB, #10B981)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Plane size={20} color="white" />
              </div>
              <span style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '20px' }}>Smart<span style={{ color: '#3b82f6' }}>Travel</span></span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
              AI-powered travel platform for modern explorers. Discover, book, and experience the world — smarter.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[Globe, Share2, Rss, Video].map((Icon, i) => (
                <div key={i} style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(37,99,235,0.4)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
                >
                  <Icon size={16} color="#94a3b8" />
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Explore', links: ['All Packages', 'Beach Getaways', 'Adventure Tours', 'Cultural Trips', 'Luxury Escapes'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog', 'Partners'] },
            { title: 'Support', links: ['Help Center', 'Contact Us', 'Cancellation Policy', 'Privacy Policy', 'Terms of Service'] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '16px', color: 'white', letterSpacing: '0.5px' }}>{col.title}</div>
              {col.links.map(link => (
                <div key={link} style={{ marginBottom: '10px' }}>
                  <span style={{ color: '#94a3b8', fontSize: '14px', cursor: 'pointer', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#60a5fa')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
                  >{link}</span>
                </div>
              ))}
            </div>
          ))}

          {/* Contact */}
          <div>
            <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '16px' }}>Contact</div>
            {[
              { icon: Mail, text: 'support@smarttravel.com' },
              { icon: Phone, text: '+91 1800-123-4567' },
              { icon: MapPin, text: 'Bengaluru, India 560001' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: '#94a3b8', fontSize: '14px' }}>
                <Icon size={15} color="#3b82f6" />
                {text}
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ color: '#64748b', fontSize: '13px' }}>© 2026 SmartTravel. All rights reserved.</p>
          <p style={{ color: '#64748b', fontSize: '13px' }}>Made with ❤️ in India · Powered by AI</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const { activePage, showBookingModal, showLoginModal, showRegisterModal } = useTravelStore();

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <HomePage />;
      case 'packages': return <PackagesPage />;
      case 'bookings': return <BookingsPage />;
      case 'admin': return <AdminDashboard />;
      default: return <HomePage />;
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - 68px)' }}>
        {renderPage()}
      </main>
      <Footer />

      {/* Modals & Overlays */}
      {showBookingModal && <BookingModal />}
      {showLoginModal && <LoginModal />}
      {showRegisterModal && <RegisterModal />}
      <AIPlanner />
      <ToastContainer />
    </>
  );
}
