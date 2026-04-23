'use client';
import React, { useState } from 'react';
import { useTravelStore } from '@/store/travelStore';
import {
  X, Star, MapPin, Clock, Users, Check, ChevronRight,
  CreditCard, Calendar, Minus, Plus, Shield, Zap
} from 'lucide-react';

export default function BookingModal() {
  const { selectedPackage, setShowBookingModal, addBooking, isLoggedIn, setShowLoginModal, user, addToast } = useTravelStore();
  const [step, setStep] = useState(1);
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState('');
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [payMethod, setPayMethod] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  if (!selectedPackage) return null;

  const total = selectedPackage.price * travelers;
  const gst = Math.round(total * 0.18);
  const grand = total + gst;

  const handleConfirm = async () => {
    if (!isLoggedIn) { setShowLoginModal(true); return; }
    if (!date) { addToast({ type: 'error', message: 'Please select a travel date.' }); return; }
    if (!name || !email) { addToast({ type: 'error', message: 'Please fill in your details.' }); return; }

    setProcessing(true);
    await new Promise(r => setTimeout(r, 2200));

    const booking = {
      id: 'b' + Math.random().toString(36).slice(2),
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      location: `${selectedPackage.location}, ${selectedPackage.country}`,
      date, travelers, totalPrice: grand,
      status: 'confirmed' as const,
      userId: user?.id || 'guest',
      createdAt: new Date().toISOString().slice(0, 10),
      image: selectedPackage.image,
    };
    addBooking(booking);
    setProcessing(false);
    setDone(true);
  };

  const close = () => {
    setShowBookingModal(false);
    setStep(1); setTravelers(1); setDate(''); setDone(false); setProcessing(false);
  };

  const steps = ['Details', 'Customize', 'Payment'];

  return (
    <div className="overlay" onClick={close}>
      <div className="modal" style={{ maxWidth: '580px' }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={{
          padding: '24px 28px 20px', borderBottom: '1px solid #f3f4f6',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div>
            <h2 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '20px' }}>
              {done ? '🎉 Booking Confirmed!' : 'Book Your Trip'}
            </h2>
            {!done && (
              <p style={{ fontSize: '13px', color: '#6b7280', marginTop: '2px' }}>
                {selectedPackage.name}
              </p>
            )}
          </div>
          <button onClick={close} style={{
            width: '36px', height: '36px', borderRadius: '10px',
            border: '1.5px solid #e5e7eb', background: 'white', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <X size={18} color="#6b7280" />
          </button>
        </div>

        {/* Success State */}
        {done ? (
          <div style={{ padding: '48px 32px', textAlign: 'center' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #10B981, #059669)',
              margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(16,185,129,0.4)'
            }} className="animate-bounce-in">
              <Check size={36} color="white" strokeWidth={3} />
            </div>
            <h3 style={{ fontFamily: 'Poppins', fontSize: '22px', fontWeight: 700, marginBottom: '8px' }}>
              You're all set!
            </h3>
            <p style={{ color: '#6b7280', marginBottom: '8px' }}>
              Your trip to <strong>{selectedPackage.location}</strong> is confirmed for <strong>{date}</strong>.
            </p>
            <p style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '32px' }}>
              Confirmation sent to <strong>{email}</strong>
            </p>
            <div style={{
              background: '#f9fafb', borderRadius: '14px', padding: '20px', marginBottom: '28px',
              display: 'flex', justifyContent: 'space-around'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '4px' }}>TOTAL PAID</div>
                <div style={{ fontWeight: 800, fontSize: '20px', color: '#111827' }}>₹{grand.toLocaleString()}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '4px' }}>TRAVELERS</div>
                <div style={{ fontWeight: 800, fontSize: '20px', color: '#111827' }}>{travelers}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#9ca3af', marginBottom: '4px' }}>DURATION</div>
                <div style={{ fontWeight: 700, fontSize: '14px', color: '#111827' }}>{selectedPackage.duration.split('/')[0].trim()}</div>
              </div>
            </div>
            <button onClick={close} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Done — View My Trips
            </button>
          </div>
        ) : (
          <>
            {/* Step Indicator */}
            <div style={{ padding: '20px 28px 0', display: 'flex', alignItems: 'center', gap: '0' }}>
              {steps.map((s, i) => (
                <React.Fragment key={s}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: i < steps.length - 1 ? 'none' : 1 }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: '13px',
                      background: step > i + 1 ? '#10B981' : step === i + 1 ? '#2563EB' : '#f3f4f6',
                      color: step >= i + 1 ? 'white' : '#9ca3af',
                      transition: 'all 0.3s'
                    }}>
                      {step > i + 1 ? <Check size={14} /> : i + 1}
                    </div>
                    <div style={{ fontSize: '11px', marginTop: '4px', fontWeight: 600, color: step === i + 1 ? '#2563EB' : '#9ca3af' }}>{s}</div>
                  </div>
                  {i < steps.length - 1 && (
                    <div style={{
                      flex: 1, height: '2px', margin: '0 8px 16px',
                      background: step > i + 1 ? '#10B981' : '#e5e7eb', transition: 'background 0.3s'
                    }} />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Package Summary */}
            <div style={{ padding: '16px 28px' }}>
              <div style={{
                display: 'flex', gap: '14px', background: '#f9fafb', borderRadius: '14px',
                padding: '14px', border: '1px solid #e5e7eb'
              }}>
                <img src={selectedPackage.image} alt={selectedPackage.name} style={{
                  width: '72px', height: '72px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>{selectedPackage.name}</div>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                      <MapPin size={12} />{selectedPackage.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                      <Clock size={12} />{selectedPackage.duration}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#f59e0b' }}>
                      <Star size={12} fill="#f59e0b" />{selectedPackage.rating} ({selectedPackage.reviews.toLocaleString()})
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP CONTENT */}
            <div style={{ padding: '0 28px 24px' }}>

              {/* STEP 1 */}
              {step === 1 && (
                <div className="animate-fade-in">
                  <h4 style={{ fontWeight: 700, marginBottom: '16px', fontSize: '15px' }}>Your Details</h4>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>Full Name</label>
                      <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
                    </div>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>Email</label>
                      <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="john@email.com" />
                    </div>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '6px' }}>Phone</label>
                      <input className="input" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="animate-fade-in">
                  <h4 style={{ fontWeight: 700, marginBottom: '16px', fontSize: '15px' }}>Customize Your Trip</h4>
                  <div style={{ display: 'grid', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>
                        <Calendar size={14} style={{ display: 'inline', marginRight: '6px' }} />Travel Date
                      </label>
                      <input
                        className="input" type="date"
                        min={new Date(Date.now() + 86400000).toISOString().slice(0, 10)}
                        value={date} onChange={e => setDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>
                        <Users size={14} style={{ display: 'inline', marginRight: '6px' }} />Travelers
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button onClick={() => setTravelers(Math.max(1, travelers - 1))}
                          style={{
                            width: '40px', height: '40px', borderRadius: '10px', border: '1.5px solid #e5e7eb',
                            background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                          }}>
                          <Minus size={16} />
                        </button>
                        <span style={{ fontWeight: 700, fontSize: '20px', minWidth: '32px', textAlign: 'center' }}>{travelers}</span>
                        <button onClick={() => setTravelers(Math.min(10, travelers + 1))}
                          style={{
                            width: '40px', height: '40px', borderRadius: '10px', border: '1.5px solid #e5e7eb',
                            background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                          }}>
                          <Plus size={16} />
                        </button>
                        <span style={{ fontSize: '13px', color: '#6b7280' }}>person(s)</span>
                      </div>
                    </div>
                    {/* What's included */}
                    <div style={{ background: '#f9fafb', borderRadius: '12px', padding: '14px' }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '10px' }}>✅ What's Included</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                        {selectedPackage.included.map(inc => (
                          <div key={inc} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#374151' }}>
                            <Check size={12} color="#10B981" strokeWidth={3} /> {inc}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="animate-fade-in">
                  <h4 style={{ fontWeight: 700, marginBottom: '16px', fontSize: '15px' }}>Payment</h4>
                  {/* Payment methods */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '20px' }}>
                    {[
                      { id: 'card', label: '💳 Card', icon: CreditCard },
                      { id: 'upi', label: '📱 UPI', icon: Zap },
                      { id: 'netbanking', label: '🏦 Net Banking', icon: Shield },
                    ].map(m => (
                      <button key={m.id} onClick={() => setPayMethod(m.id)}
                        style={{
                          padding: '12px', borderRadius: '10px', cursor: 'pointer',
                          border: payMethod === m.id ? '2px solid #2563EB' : '1.5px solid #e5e7eb',
                          background: payMethod === m.id ? '#dbeafe' : 'white',
                          fontSize: '13px', fontWeight: 600,
                          color: payMethod === m.id ? '#2563EB' : '#374151',
                          transition: 'all 0.2s'
                        }}>
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {payMethod === 'card' && (
                    <div style={{ display: 'grid', gap: '10px', marginBottom: '16px' }}>
                      <input className="input" placeholder="Card Number: 4242 4242 4242 4242" />
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <input className="input" placeholder="MM/YY" />
                        <input className="input" placeholder="CVV" />
                      </div>
                      <input className="input" placeholder="Name on card" />
                    </div>
                  )}
                  {payMethod === 'upi' && (
                    <input className="input" placeholder="Enter UPI ID (e.g. name@paytm)" style={{ marginBottom: '16px' }} />
                  )}
                  {payMethod === 'netbanking' && (
                    <select className="input" style={{ marginBottom: '16px' }}>
                      <option>Select your bank</option>
                      <option>HDFC Bank</option>
                      <option>SBI</option>
                      <option>ICICI Bank</option>
                      <option>Axis Bank</option>
                    </select>
                  )}

                  {/* Price breakdown */}
                  <div style={{ background: '#f9fafb', borderRadius: '14px', padding: '16px', border: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                      <span style={{ color: '#6b7280' }}>₹{selectedPackage.price.toLocaleString()} × {travelers} traveler{travelers > 1 ? 's' : ''}</span>
                      <span style={{ fontWeight: 600 }}>₹{total.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                      <span style={{ color: '#6b7280' }}>GST (18%)</span>
                      <span style={{ fontWeight: 600 }}>₹{gst.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '18px', borderTop: '1px solid #e5e7eb', paddingTop: '10px' }}>
                      <span>Total</span>
                      <span style={{ color: '#2563EB' }}>₹{grand.toLocaleString()}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '12px', fontSize: '12px', color: '#10B981' }}>
                    <Shield size={13} /> 100% Secure Payment · SSL Encrypted
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div style={{
              padding: '20px 28px', borderTop: '1px solid #f3f4f6',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              {step > 1 ? (
                <button onClick={() => setStep(step - 1)} className="btn-ghost">← Back</button>
              ) : (
                <button onClick={close} className="btn-ghost">Cancel</button>
              )}

              {step < 3 ? (
                <button onClick={() => setStep(step + 1)} className="btn-primary">
                  Next Step <ChevronRight size={15} />
                </button>
              ) : (
                <button onClick={handleConfirm} className="btn-secondary" disabled={processing}
                  style={{ opacity: processing ? 0.8 : 1, minWidth: '160px', justifyContent: 'center' }}>
                  {processing ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin-slow 0.8s linear infinite' }} />
                      Processing...
                    </span>
                  ) : `Pay ₹${grand.toLocaleString()}`}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
