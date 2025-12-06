import React, { useState } from 'react';
import api from '../api';
import Layout from '../components/Layout';

export default function TenantSetupPage({ onLogout }) {
  const [shopDomain, setShopDomain] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/tenant/shopify', { shopDomain, accessToken });
      alert('Shopify config saved. You can now sync data.');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save config');
    } finally {
      setSaving(false);
    }
  }

  async function handleSync() {
    try {
      await api.post('/shopify/sync-now');
      alert('Sync triggered. Refresh dashboard soon.');
    } catch (err) {
      alert(err.response?.data?.message || 'Sync failed');
    }
  }

  return (
    <Layout onLogout={onLogout}>
      <h2>Tenant Shopify Setup</h2>
      <form onSubmit={handleSave} style={{ maxWidth: 480, marginTop: 16 }}>
        <label>
          Shopify Shop Domain (e.g. my-store.myshopify.com)
          <input
            value={shopDomain}
            onChange={(e) => setShopDomain(e.target.value)}
            required
            style={{ width: '100%', marginBottom: 8 }}
          />
        </label>
        <label>
          Admin API Access Token
          <input
            value={accessToken}
            onChange={(e) => setAccessToken(e.target.value)}
            required
            style={{ width: '100%', marginBottom: 8 }}
          />
        </label>
        <button type="submit" disabled={saving}>
          Save
        </button>
      </form>

      <button style={{ marginTop: 16 }} onClick={handleSync}>
        Trigger Manual Sync
      </button>
    </Layout>
  );
}
