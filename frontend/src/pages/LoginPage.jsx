import React, { useState } from 'react';
import api, { setAuthToken } from '../api';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [tenantName, setTenantName] = useState('');
  const [tenantIdentifier, setTenantIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (mode === 'register') {
        const res = await api.post('/auth/register-tenant', {
          tenantName,
          tenantIdentifier,
          email,
          password
        });
        setAuthToken(res.data.token);
        navigate('/tenant-setup');
      } else {
        const res = await api.post('/auth/login', { email, password });
        setAuthToken(res.data.token);
        navigate('/');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Request failed');
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#e5e7eb'
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: 'white',
          padding: 24,
          borderRadius: 8,
          minWidth: 320,
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
        }}
      >
        <h2 style={{ marginBottom: 16 }}>
          {mode === 'login' ? 'Login' : 'Register Tenant'}
        </h2>

        {mode === 'register' && (
          <>
            <label>
              Tenant Name
              <input
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                required
                style={{ width: '100%', marginBottom: 8 }}
              />
            </label>
            <label>
              Tenant Identifier (slug)
              <input
                value={tenantIdentifier}
                onChange={(e) => setTenantIdentifier(e.target.value)}
                required
                style={{ width: '100%', marginBottom: 8 }}
              />
            </label>
          </>
        )}

        <label>
          Email
          <input
            type="email"
            value={email}
            autoComplete="username"
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', marginBottom: 8 }}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', marginBottom: 16 }}
          />
        </label>

        <button type="submit" style={{ width: '100%', marginBottom: 8 }}>
          {mode === 'login' ? 'Login' : 'Register & Continue'}
        </button>

        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          style={{ width: '100%', marginTop: 4 }}
        >
          {mode === 'login'
            ? 'New retailer? Register tenant'
            : 'Already have an account? Login'}
        </button>
      </form>
    </div>
  );
}
