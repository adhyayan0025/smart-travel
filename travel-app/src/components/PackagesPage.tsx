'use client';
import React, { useEffect } from 'react';
import { useTravelStore } from '@/store/travelStore';
import { PackageCard } from './PackageCard';
import { Search, SlidersHorizontal, X } from 'lucide-react';

const CATEGORIES = ['All', 'Beach', 'Adventure', 'Cultural', 'Luxury'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function PackagesPage() {
  const {
    filteredPackages, searchQuery, setSearchQuery, selectedCategory,
    setSelectedCategory, sortBy, setSortBy, priceRange, setPriceRange, filterPackages
  } = useTravelStore();

  useEffect(() => { filterPackages(); }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      {/* Page Header */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a5f, #2563EB)', padding: '48px 0 64px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 style={{ color: 'white', fontSize: '40px', fontWeight: 900, fontFamily: 'Poppins', marginBottom: '12px' }}>
            Explore All Packages
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px' }}>
            {filteredPackages.length} packages available · Find your perfect trip
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: '-32px', paddingBottom: '60px' }}>
        {/* Filter Bar */}
        <div className="card" style={{ padding: '20px 24px', marginBottom: '28px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Search */}
          <div style={{ flex: '1 1 240px', position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={16} color="#9ca3af" style={{ position: 'absolute', left: '14px' }} />
            <input
              className="input"
              style={{ paddingLeft: '40px' }}
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} style={{ position: 'absolute', right: '12px', background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={14} color="#9ca3af" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '8px 16px', borderRadius: '99px', border: 'none', cursor: 'pointer',
                  fontWeight: 600, fontSize: '13px',
                  background: selectedCategory === cat ? 'linear-gradient(135deg, #2563EB, #1d4ed8)' : '#f3f4f6',
                  color: selectedCategory === cat ? 'white' : '#6b7280',
                  boxShadow: selectedCategory === cat ? '0 4px 12px rgba(37,99,235,0.3)' : 'none',
                  transition: 'all 0.2s'
                }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            className="input"
            style={{ width: 'auto', paddingRight: '36px', flexShrink: 0, cursor: 'pointer' }}
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {/* Price Range */}
        <div className="card" style={{ padding: '16px 24px', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <SlidersHorizontal size={16} color="#2563EB" />
            <span style={{ fontWeight: 600, fontSize: '14px' }}>Budget:</span>
            <span style={{ color: '#2563EB', fontWeight: 700 }}>up to ₹{priceRange[1].toLocaleString()}</span>
          </div>
          <input
            type="range" min={5000} max={250000} step={5000}
            value={priceRange[1]} onChange={e => setPriceRange([0, Number(e.target.value)])}
            style={{ flex: 1, minWidth: '200px', accentColor: '#2563EB' }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            {[50000, 100000, 200000].map(p => (
              <button key={p} onClick={() => setPriceRange([0, p])}
                style={{
                  padding: '6px 14px', borderRadius: '99px', border: 'none', cursor: 'pointer',
                  fontSize: '12px', fontWeight: 600,
                  background: priceRange[1] === p ? '#dbeafe' : '#f3f4f6',
                  color: priceRange[1] === p ? '#2563EB' : '#6b7280', transition: 'all 0.2s'
                }}>
                ₹{p >= 100000 ? (p / 100000) + 'L' : (p / 1000) + 'K'}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filteredPackages.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ fontWeight: 700, fontSize: '22px', marginBottom: '8px' }}>No packages found</h3>
            <p style={{ color: '#6b7280' }}>Try adjusting your filters or search query</p>
            <button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setPriceRange([0, 250000]); }}
              className="btn-primary" style={{ marginTop: '20px' }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px', fontWeight: 500 }}>
              Showing <strong style={{ color: '#111827' }}>{filteredPackages.length}</strong> packages
              {selectedCategory !== 'All' && <> in <strong style={{ color: '#2563EB' }}>{selectedCategory}</strong></>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
              {filteredPackages.map((pkg, i) => (
                <PackageCard key={pkg.id} pkg={pkg} delay={i * 60} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
