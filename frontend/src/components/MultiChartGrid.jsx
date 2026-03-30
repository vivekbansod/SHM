import React from 'react';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const MiniTip = ({ active, payload, color }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--tooltip-bg)', border: '1px solid var(--tooltip-border)', borderRadius: '6px', padding: '6px 10px' }}>
      <span className="mono" style={{ fontSize: '11px', fontWeight: 700, color }}>{typeof payload[0].value === 'number' ? payload[0].value.toFixed(2) : payload[0].value}</span>
    </div>
  );
};

function Mini({ title, subtitle, color, children }) {
  return (
    <div className="card" style={{ padding: '14px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <div>
          <p style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)', margin: 0 }}>{title}</p>
          {subtitle && <p className="label" style={{ margin: '2px 0 0' }}>{subtitle}</p>}
        </div>
        <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: color }} />
      </div>
      <div style={{ flex: 1, marginLeft: '-10px' }}>{children}</div>
    </div>
  );
}

export default function MultiChartGrid({ history }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', height: '190px' }}>
      <Mini title="Health Decay" subtitle="TREND / 50 FRAMES" color="var(--safe)">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history}>
            <defs>
              <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" hide />
            <YAxis domain={[0, 100]} hide />
            <Tooltip content={<MiniTip color="#22c55e" />} />
            <Area type="monotone" dataKey="health" fill="url(#hg)" stroke="#22c55e" strokeWidth={2} dot={false} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Mini>

      <Mini title="Deformation Growth" subtitle="mm / REALTIME" color="var(--danger)">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <XAxis dataKey="time" hide />
            <YAxis domain={['auto', 'auto']} hide />
            <Tooltip content={<MiniTip color="#ef4444" />} />
            <Line type="stepAfter" dataKey="deformation" stroke="#ef4444" strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </Mini>
    </div>
  );
}
