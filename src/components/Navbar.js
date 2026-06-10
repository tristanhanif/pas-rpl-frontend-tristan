'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar({ userName }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <nav className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 24px', margin: '20px', alignItems: 'center' }}>
      <div className="logo">
        <h3 className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Task Manager PAS</h3>
      </div>

      <div className="user-menu" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #818cf8, #c084fc)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
            {userName ? userName.charAt(0).toUpperCase() : 'U'}
          </div>
          <span className="user-name" style={{ fontWeight: '500' }}>{userName || 'User'}</span>
        </div>

        <button onClick={handleLogout} className="btn btn-danger" style={{ padding: '8px 16px', fontSize: '0.875rem' }}>
          Logout
        </button>
      </div>
    </nav>
  );
}
