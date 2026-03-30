import React from 'react';

export default function HealthGauge({ percentage, status }) {
  const pct = Math.max(0, Math.min(100, percentage ?? 0));
  const SIZE = 220;
  const SW = 12;
  const center = SIZE / 2;
  const r = center - SW / 2;
  const circ = 2 * Math.PI * r;
  const ARC = 270;
  const arcLen = (ARC / 360) * circ;
  const fillLen = (pct / 100) * arcLen;

  const color = pct >= 70 ? 'var(--safe)' : pct >= 40 ? 'var(--warning)' : 'var(--danger)';
  const dimColor = pct >= 70 ? 'var(--safe-dim)' : pct >= 40 ? 'var(--warning-dim)' : 'var(--danger-dim)';
  const statusLabel = pct >= 70 ? 'SAFE' : pct >= 40 ? 'WARNING' : 'DANGER';
  const chipClass = pct >= 70 ? 'chip chip-safe' : pct >= 40 ? 'chip chip-warn' : 'chip chip-danger';

  return (
    <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <p className="label" style={{ alignSelf: 'flex-start', marginBottom: '16px' }}>System Health Core</p>

      <div style={{ position: 'relative', width: SIZE, height: SIZE }}>
        {/* Glow bg */}
        <div
          className="anim-glow"
          style={{
            position: 'absolute', inset: '20px',
            borderRadius: '50%',
            background: dimColor,
            filter: 'blur(16px)',
          }}
        />

        {/* SVG Arc */}
        <svg width={SIZE} height={SIZE} style={{ transform: 'rotate(135deg)' }}>
          {/* Track */}
          <circle
            cx={center} cy={center} r={r}
            fill="none" stroke="var(--border)"
            strokeWidth={SW} strokeLinecap="round"
            strokeDasharray={`${arcLen} ${circ - arcLen}`}
            strokeDashoffset={0}
          />
          {/* Fill */}
          <circle
            cx={center} cy={center} r={r}
            fill="none" stroke={color}
            strokeWidth={SW} strokeLinecap="round"
            strokeDasharray={`${fillLen} ${circ - fillLen}`}
            strokeDashoffset={0}
            style={{
              transition: 'stroke-dasharray 1.2s cubic-bezier(0.4,0,0.2,1)',
              filter: `drop-shadow(0 0 8px ${color})`,
            }}
          />
        </svg>

        {/* Center label */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span
            className="heading"
            style={{ fontSize: '3rem', lineHeight: 1, color: 'var(--text-primary)' }}
          >
            {Math.round(pct)}
          </span>
          <span className="label" style={{ marginTop: '4px' }}>% integrity</span>
        </div>
      </div>

      {/* Status badge */}
      <span className={chipClass} style={{ marginTop: '12px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em' }}>
        {statusLabel}
      </span>
    </div>
  );
}
