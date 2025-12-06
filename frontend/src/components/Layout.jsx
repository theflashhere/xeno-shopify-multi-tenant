import React from 'react';

export default function Layout({ onLogout, children }) {
  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <header
        style={{
          padding: '12px 24px',
          background: '#111827',
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between'
        }}
      >
        <div>Xeno Shopify Insights</div>
        <button onClick={onLogout} style={{ background: 'white', borderRadius: 4 }}>
          Logout
        </button>
      </header>
      <main style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
        {children}
      </main>
    </div>
  );
}
