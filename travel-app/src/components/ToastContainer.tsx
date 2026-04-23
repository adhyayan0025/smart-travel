'use client';
import React from 'react';
import { useTravelStore } from '@/store/travelStore';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useTravelStore();

  const icons = {
    success: <CheckCircle size={18} color="#10B981" />,
    error: <AlertCircle size={18} color="#ef4444" />,
    info: <Info size={18} color="#2563EB" />,
    warning: <AlertTriangle size={18} color="#F59E0B" />,
  };

  const colors = {
    success: { bg: '#f0fdf4', border: '#bbf7d0', text: '#166534' },
    error: { bg: '#fef2f2', border: '#fecaca', text: '#991b1b' },
    info: { bg: '#eff6ff', border: '#bfdbfe', text: '#1d4ed8' },
    warning: { bg: '#fffbeb', border: '#fde68a', text: '#92400e' },
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '360px' }}>
      {toasts.map(toast => {
        const c = colors[toast.type];
        return (
          <div key={toast.id} className="animate-toast"
            style={{
              display: 'flex', alignItems: 'flex-start', gap: '12px',
              padding: '14px 16px', borderRadius: '14px',
              background: c.bg, border: `1px solid ${c.border}`,
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              color: c.text
            }}>
            <div style={{ flexShrink: 0, marginTop: '1px' }}>{icons[toast.type]}</div>
            <div style={{ flex: 1, fontSize: '14px', fontWeight: 500, lineHeight: 1.5 }}>{toast.message}</div>
            <button onClick={() => removeToast(toast.id)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0', flexShrink: 0, opacity: 0.6 }}>
              <X size={16} color={c.text} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
