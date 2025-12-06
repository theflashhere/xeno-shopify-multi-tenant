import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export default function OrdersChart({ data }) {
  const chartData = (data || []).map((d) => ({
    date: d.date,
    orders: Number(d.orderCount),
    revenue: Number(d.revenue)
  }));

  return (
    <div
      style={{
        background: 'white',
        padding: 16,
        borderRadius: 8,
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        marginTop: 24
      }}
    >
      <h3>Orders & Revenue by Date</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Line yAxisId="left" type="monotone" dataKey="orders" dot={false} />
          <Line yAxisId="right" type="monotone" dataKey="revenue" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
