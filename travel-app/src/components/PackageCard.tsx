'use client';
import React, { useState } from 'react';
import { useTravelStore } from '@/store/travelStore';
import {
  Star, MapPin, Clock, Users, Heart, ArrowRight, Tag, TrendingUp, X
} from 'lucide-react';

interface PackageCardProps {
  pkg: ReturnType<typeof useTravelStore>['packages'][0];
  delay?: number;
}

export function PackageCard({ pkg, delay = 0 }: PackageCardProps) {
  const { selectPackage, setShowBookingModal, addToast } = useTravelStore();
  const [wished, setWished] = useState(false);
  const [imgError, setImgError] = useState(false);

  const discount = Math.round((1 - pkg.price / pkg.originalPrice) * 100);

  const handleBook = () => {
    selectPackage(pkg);
    setShowBookingModal(true);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setWished(!wished);
    addToast({
      type: wished ? 'info' : 'success',
      message: wished ? `Removed from wishlist` : `❤️ Added ${pkg.name} to wishlist!`
    });
  };

  return (
    <div
      className="card animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, opacity: 0 }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
        <img
          src={imgError ? `https://source.unsplash.com/800x600/?${pkg.category.toLowerCase()},travel` : pkg.image}
          alt={pkg.name}
          onError={() => setImgError(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        />

        {/* Overlay badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px' }}>
          {pkg.popular && (
            <span style={{
              background: 'linear-gradient(135deg, #F59E0B, #ef4444)',
              color: 'white', padding: '4px 10px', borderRadius: '99px',
              fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px'
            }}>
              <TrendingUp size={11} /> HOT
            </span>
          )}
          <span className="badge badge-blue" style={{ fontSize: '11px', fontWeight: 700 }}>
            {pkg.category}
          </span>
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          style={{
            position: 'absolute', top: '12px', right: '12px',
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.95)', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)', transition: 'transform 0.2s'
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.15)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <Heart size={16} color={wished ? '#ef4444' : '#6b7280'} fill={wished ? '#ef4444' : 'none'} />
        </button>

        {/* Discount */}
        {discount > 0 && (
          <div style={{
            position: 'absolute', bottom: '12px', left: '12px',
            background: '#10B981', color: 'white',
            padding: '4px 10px', borderRadius: '99px', fontSize: '12px', fontWeight: 700
          }}>
            {discount}% OFF
          </div>
        )}

        {/* Availability */}
        <div style={{
          position: 'absolute', bottom: '12px', right: '12px',
          background: pkg.available <= 5 ? 'rgba(239,68,68,0.9)' : 'rgba(0,0,0,0.65)',
          color: 'white', padding: '4px 10px', borderRadius: '99px',
          fontSize: '11px', fontWeight: 600
        }}>
          {pkg.available <= 5 ? `⚠️ Only ${pkg.available} left!` : `${pkg.available} spots`}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '17px', lineHeight: 1.3, flex: 1, marginRight: '8px' }}>
            {pkg.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <span style={{ fontWeight: 700, fontSize: '14px' }}>{pkg.rating}</span>
            <span style={{ fontSize: '12px', color: '#9ca3af' }}>({pkg.reviews.toLocaleString()})</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px', color: '#6b7280' }}>
          <MapPin size={13} />
          <span style={{ fontSize: '13px' }}>{pkg.location}, {pkg.country}</span>
        </div>

        <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '14px', lineHeight: 1.5 }}>
          {pkg.description.slice(0, 100)}...
        </p>

        <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#6b7280' }}>
            <Clock size={13} color="#2563EB" />
            {pkg.duration}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#6b7280' }}>
            <Users size={13} color="#10B981" />
            Group friendly
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {pkg.tags.slice(0, 3).map(tag => (
            <span key={tag} style={{
              padding: '3px 10px', borderRadius: '99px', fontSize: '11px', fontWeight: 500,
              background: '#f3f4f6', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '4px'
            }}>
              <Tag size={10} />{tag}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span style={{ fontSize: '22px', fontWeight: 800, color: '#111827', fontFamily: 'Poppins' }}>
                ₹{pkg.price.toLocaleString()}
              </span>
              <span style={{ fontSize: '13px', color: '#9ca3af', textDecoration: 'line-through' }}>
                ₹{pkg.originalPrice.toLocaleString()}
              </span>
            </div>
            <div style={{ fontSize: '11px', color: '#6b7280' }}>per person</div>
          </div>
          <button onClick={handleBook} className="btn-primary" style={{ padding: '10px 18px', fontSize: '13px' }}>
            Book Now <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
