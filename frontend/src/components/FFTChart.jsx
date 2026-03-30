import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Tip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card" style={{ padding: '10px 14px', background: 'var(--tooltip-bg)', border: '1px solid var(--tooltip-border)' }}>
      <p className="label" style={{ marginBottom: '4px' }}>{payload[0]?.payload?.freq}</p>
      <p className="mono" style={{ fontSize: '13px', fontWeight: 700, color: '#818cf8', margin: 0 }}>{payload[0].value} dB</p>
    </div>
  );
};

const COLORS = ['#2196f3','#3b82f6','#60a5fa','#818cf8','#a78bfa','#c084fc','#e879f9','#f0abfc'];

export default function FFTChart({ data = [] }) {
  const peak = data.length ? [...data].sort((a, b) => b.amp - a.amp)[0] : null;
  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <p className="heading" style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)', fontWeight: 600 }}>
          Frequency Spectrum <span className="label">(FFT)</span>
        </p>
        <span className="chip" style={{ fontSize: '10px', color: '#818cf8', background: 'rgba(129,140,248,0.08)', borderColor: 'rgba(129,140,248,0.2)' }}>Spectral</span>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -4 }} barSize={20}>
          <CartesianGrid strokeDasharray="3 6" stroke="var(--chart-grid)" vertical={false} />
          <XAxis dataKey="freq" stroke="var(--chart-tick)" fontSize={10} tickLine={false} axisLine={false} tick={{ fill: 'var(--text-label)' }} fontFamily="monospace" />
          <YAxis stroke="var(--chart-tick)" fontSize={10} tickLine={false} axisLine={false} width={42} tick={{ fill: 'var(--text-label)' }} fontFamily="monospace" />
          <Tooltip content={<Tip />} cursor={{ fill: 'var(--bg-input)', radius: 4 }} />
          <Bar dataKey="amp" radius={[4, 4, 0, 0]} isAnimationActive animationDuration={400}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {peak && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
          <span className="label">Dominant Frequency</span>
          <span className="mono" style={{ fontSize: '13px', fontWeight: 700, color: '#818cf8' }}>{peak.freq} · {peak.amp} dB</span>
        </div>
      )}
    </div>
  );
}
