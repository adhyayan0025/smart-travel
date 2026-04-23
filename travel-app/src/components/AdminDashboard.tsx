'use client';
import React, { useState } from 'react';
import { useTravelStore } from '@/store/travelStore';
import {
  LayoutDashboard, Package, BookOpen, TrendingUp, Users,
  DollarSign, Star, Eye, Edit, Trash2, Plus, ArrowUpRight
} from 'lucide-react';

const MOCK_ANALYTICS = {
  revenue: 2847650, bookings: 342, users: 1205, rating: 4.8,
  monthly: [180000, 240000, 310000, 280000, 420000, 380000, 450000, 510000, 490000, 580000, 620000, 680000],
};

export default function AdminDashboard() {
  const { packages, bookings, user } = useTravelStore();
  const [activeTab, setActiveTab] = useState('overview');

  if (user?.role !== 'admin') {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
        <div style={{ fontSize: '64px' }}>🚫</div>
        <h2 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '24px' }}>Admin Access Required</h2>
        <p style={{ color: '#6b7280' }}>You don't have permission to view this page.</p>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'packages', label: 'Packages', icon: Package },
    { id: 'bookings', label: 'Bookings', icon: BookOpen },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  ];

  const stats = [
    { label: 'Total Revenue', value: `₹${(MOCK_ANALYTICS.revenue / 100000).toFixed(1)}L`, change: '+18.2%', icon: DollarSign, color: '#2563EB', bg: '#dbeafe' },
    { label: 'Total Bookings', value: MOCK_ANALYTICS.bookings, change: '+12.5%', icon: BookOpen, color: '#10B981', bg: '#d1fae5' },
    { label: 'Active Users', value: MOCK_ANALYTICS.users.toLocaleString(), change: '+8.7%', icon: Users, color: '#F59E0B', bg: '#fef3c7' },
    { label: 'Avg Rating', value: MOCK_ANALYTICS.rating + '★', change: '+0.2', icon: Star, color: '#8b5cf6', bg: '#ede9fe' },
  ];

  const maxMonthly = Math.max(...MOCK_ANALYTICS.monthly);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #2563EB)', padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ color: 'white', fontFamily: 'Poppins', fontWeight: 800, fontSize: '32px', marginBottom: '6px' }}>
                Admin Dashboard
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.7)' }}>Welcome back, {user.name} 👋</p>
            </div>
            <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Plus size={16} /> Add Package
            </button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px', marginTop: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', padding: '4px', width: 'fit-content' }}>
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '10px 20px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: 600, transition: 'all 0.2s',
                  background: activeTab === tab.id ? 'white' : 'transparent',
                  color: activeTab === tab.id ? '#2563EB' : 'rgba(255,255,255,0.75)',
                  boxShadow: activeTab === tab.id ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                }}>
                <tab.icon size={15} />{tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '-32px', paddingBottom: '60px' }}>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '28px' }}>
              {stats.map((s, i) => (
                <div key={s.label} className="card animate-fade-in-up" style={{ padding: '24px', animationDelay: `${i * 80}ms`, opacity: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <s.icon size={22} color={s.color} />
                    </div>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '99px', background: '#d1fae5', color: '#065f46', fontSize: '12px', fontWeight: 700 }}>
                      <ArrowUpRight size={12} />{s.change}
                    </span>
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: 900, fontFamily: 'Poppins', color: '#111827', marginBottom: '4px' }}>{s.value}</div>
                  <div style={{ fontSize: '13px', color: '#6b7280' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Chart + Recent Bookings */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* Revenue Chart */}
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '16px' }}>Monthly Revenue</div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>FY 2025–26</div>
                  </div>
                  <span className="badge badge-green">+18.2% YoY</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '160px' }}>
                  {MOCK_ANALYTICS.monthly.map((val, i) => (
                    <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '4px' }}>
                      <div style={{
                        width: '100%', borderRadius: '6px 6px 0 0',
                        height: `${(val / maxMonthly) * 140}px`,
                        background: i === new Date().getMonth()
                          ? 'linear-gradient(180deg, #2563EB, #1d4ed8)'
                          : 'linear-gradient(180deg, #bfdbfe, #93c5fd)',
                        transition: 'height 0.8s ease', cursor: 'pointer',
                        position: 'relative'
                      }}
                        title={`₹${(val / 1000).toFixed(0)}K`}
                      />
                      <span style={{ fontSize: '9px', color: '#9ca3af', fontWeight: 500 }}>{months[i].slice(0, 1)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Packages */}
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '20px' }}>Top Packages</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {packages.filter(p => p.popular).slice(0, 4).map((pkg, i) => (
                    <div key={pkg.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '13px', color: '#2563EB', flexShrink: 0 }}>{i + 1}</div>
                      <img src={pkg.image} alt={pkg.name} style={{ width: '44px', height: '44px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '13px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{pkg.name}</div>
                        <div style={{ fontSize: '11px', color: '#6b7280' }}>{pkg.reviews} reviews · ★{pkg.rating}</div>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '14px', color: '#10B981', flexShrink: 0 }}>₹{(pkg.price / 1000).toFixed(0)}K</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PACKAGES TAB */}
        {activeTab === 'packages' && (
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: '16px' }}>All Packages ({packages.length})</div>
              <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}><Plus size={14} /> Add New</button>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                    {['Package', 'Location', 'Price', 'Rating', 'Category', 'Available', 'Actions'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {packages.map((pkg, i) => (
                    <tr key={pkg.id} style={{ borderBottom: '1px solid #f9fafb', transition: 'background 0.15s' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#fafafa')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'white')}
                    >
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <img src={pkg.image} alt={pkg.name} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                          <div style={{ fontWeight: 600, fontSize: '13px', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{pkg.name}</div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '13px', color: '#6b7280' }}>{pkg.location}, {pkg.country}</td>
                      <td style={{ padding: '14px 16px', fontWeight: 700, fontSize: '14px' }}>₹{pkg.price.toLocaleString()}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: 600, color: '#f59e0b' }}>
                          ★ {pkg.rating}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px' }}><span className="badge badge-blue">{pkg.category}</span></td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ fontWeight: 600, fontSize: '13px', color: pkg.available <= 5 ? '#ef4444' : '#10B981' }}>{pkg.available}</span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button style={{ width: '30px', height: '30px', borderRadius: '8px', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Eye size={13} color="#6b7280" /></button>
                          <button style={{ width: '30px', height: '30px', borderRadius: '8px', border: '1px solid #dbeafe', background: '#eff6ff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Edit size={13} color="#2563EB" /></button>
                          <button style={{ width: '30px', height: '30px', borderRadius: '8px', border: '1px solid #fecaca', background: '#fef2f2', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Trash2 size={13} color="#ef4444" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === 'bookings' && (
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6' }}>
              <div style={{ fontWeight: 700, fontSize: '16px' }}>All Bookings</div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
                    {['Booking ID', 'Package', 'Date', 'Travelers', 'Amount', 'Status'].map(h => (
                      <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => {
                    const st = { confirmed: { bg: '#d1fae5', color: '#065f46' }, pending: { bg: '#fef3c7', color: '#92400e' }, cancelled: { bg: '#fee2e2', color: '#991b1b' } }[b.status];
                    return (
                      <tr key={b.id} style={{ borderBottom: '1px solid #f9fafb' }}>
                        <td style={{ padding: '14px 16px', fontSize: '13px', fontFamily: 'monospace', color: '#6b7280' }}>#{b.id.toUpperCase().slice(0, 8)}</td>
                        <td style={{ padding: '14px 16px', fontWeight: 600, fontSize: '13px' }}>{b.packageName}</td>
                        <td style={{ padding: '14px 16px', fontSize: '13px', color: '#6b7280' }}>{b.date}</td>
                        <td style={{ padding: '14px 16px', fontSize: '13px' }}>{b.travelers}</td>
                        <td style={{ padding: '14px 16px', fontWeight: 700 }}>₹{b.totalPrice.toLocaleString()}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '99px', background: st.bg, color: st.color, fontSize: '12px', fontWeight: 700, textTransform: 'capitalize' }}>{b.status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div style={{ display: 'grid', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {/* Category breakdown */}
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '20px' }}>Bookings by Category</div>
                {[{ label: 'Beach', val: 38, color: '#2563EB' }, { label: 'Adventure', val: 27, color: '#10B981' }, { label: 'Cultural', val: 22, color: '#F59E0B' }, { label: 'Luxury', val: 13, color: '#8b5cf6' }].map(item => (
                  <div key={item.label} style={{ marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                      <span>{item.label}</span><span style={{ color: item.color }}>{item.val}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${item.val}%`, background: item.color }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Key metrics */}
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '20px' }}>Key Metrics</div>
                {[
                  { label: 'Conversion Rate', value: '8.4%', trend: '↑ 1.2%' },
                  { label: 'Avg Booking Value', value: '₹83,260', trend: '↑ ₹5,400' },
                  { label: 'Repeat Customers', value: '34%', trend: '↑ 4%' },
                  { label: 'Customer Satisfaction', value: '96.8%', trend: '↑ 0.8%' },
                  { label: 'Cancellation Rate', value: '3.2%', trend: '↓ 0.5%' },
                ].map(m => (
                  <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f3f4f6' }}>
                    <span style={{ fontSize: '13px', color: '#374151' }}>{m.label}</span>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '15px' }}>{m.value}</div>
                      <div style={{ fontSize: '11px', color: '#10B981' }}>{m.trend}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
