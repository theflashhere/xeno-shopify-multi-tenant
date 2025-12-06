import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import MetricCard from '../components/MetricCard';
import OrdersChart from '../components/OrdersChart';
import api from '../api';

export default function DashboardPage({ onLogout }) {
  const [summary, setSummary] = useState(null);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  async function loadSummary() {
    const res = await api.get('/insights/summary', {
      params: { from: from || undefined, to: to || undefined }
    });
    setSummary(res.data);
  }

  useEffect(() => {
    loadSummary();
  }, []);

  return (
    <Layout onLogout={onLogout}>
      <h2>Business Performance Overview</h2>

      <div style={{ marginTop: 16, marginBottom: 16 }}>
        <label style={{ marginRight: 8 }}>
          From:{' '}
          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
        </label>
        <label style={{ marginRight: 8 }}>
          To:{' '}
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
        </label>
        <button onClick={loadSummary}>Apply</button>
      </div>

      {summary && (
        <>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
              gap: 16
            }}
          >
            <MetricCard label="Total Customers" value={summary.totalCustomers} />
            <MetricCard label="Total Orders" value={summary.totalOrders} />
            <MetricCard
              label="Total Revenue"
              value={Number(summary.totalRevenue).toFixed(2)}
            />
          </div>

          <OrdersChart data={summary.ordersByDate} />

          <div
            style={{
              background: 'white',
              padding: 16,
              borderRadius: 8,
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              marginTop: 24
            }}
          >
            <h3>Top 5 Customers by Spend</h3>
            <table style={{ width: '100%', marginTop: 8 }}>
              <thead>
                <tr>
                  <th align="left">Customer</th>
                  <th align="left">Email</th>
                  <th align="right">Total Spent</th>
                </tr>
              </thead>
              <tbody>
                {(summary.topCustomers || []).map((c) => (
                  <tr key={c.customerId}>
                    <td>
                      {c.Customer?.firstName} {c.Customer?.lastName}
                    </td>
                    <td>{c.Customer?.email}</td>
                    <td align="right">
                      {Number(c.totalSpent).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Layout>
  );
}
