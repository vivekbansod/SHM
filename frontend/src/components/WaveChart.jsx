import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card" style={{ padding: '10px 14px', background: 'var(--tooltip-bg)', border: '1px solid var(--tooltip-border)' }}>
      <p className="label" style={{ marginBottom: '4px' }}>{label}</p>
      <p className="mono" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--blue)', margin: 0 }}>
        {Math.round(payload[0].value).toLocaleString()} mg
      </p>
    </div>
  );
};

export default function WaveChart({ data }) {
  const latest = data.length > 0 ? Math.round(data[data.length - 1]?.ax ?? 0) : null;
  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="live-dot" style={{ background: 'var(--blue)' }} />
          <p className="heading" style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)', fontWeight: 600 }}>Vibration Stream</p>
          <span className="label">(AX)</span>
        </div>
        <span className="chip chip-blue" style={{ fontSize: '10px' }}>Real-time</span>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -4 }}>
          <defs>
            <linearGradient id="wg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2196f3" stopOpacity={0.7} />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 6" stroke="var(--chart-grid)" vertical={false} />
          <XAxis dataKey="time" stroke="var(--chart-tick)" fontSize={10} tickLine={false} axisLine={false} fontFamily="monospace" tick={{ fill: 'var(--text-label)' }} interval="preserveStartEnd" />
          <YAxis stroke="var(--chart-tick)" fontSize={10} tickLine={false} axisLine={false} width={54} domain={['dataMin - 500', 'dataMax + 500']} tick={{ fill: 'var(--text-label)' }} fontFamily="monospace" />
          <Tooltip content={<Tip />} />
          <Line type="monotone" dataKey="ax" stroke="url(#wg)" strokeWidth={2.5} dot={false} isAnimationActive animationDuration={300} />
        </LineChart>
      </ResponsiveContainer>

      {latest !== null && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
          <span className="label">Latest Reading</span>
          <span className="mono" style={{ fontSize: '13px', fontWeight: 700, color: 'var(--blue)' }}>{latest.toLocaleString()} mg</span>
        </div>
      )}
    </div>
  );
}
