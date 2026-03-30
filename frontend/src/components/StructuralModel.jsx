import React, { useState } from 'react';

const ZONES = [
  { id: 'TOP',    label: 'Deck / Superstructure', desc: 'Primary load path' },
  { id: 'MIDDLE', label: 'Mid-Span Girder',       desc: 'Flexural critical zone' },
  { id: 'BASE',   label: 'Foundation / Abutment', desc: 'Bearing support zone' },
];

export default function StructuralModel({ location, status, crack }) {
  const [hovered, setHovered] = useState(null);
  const isDanger = status === 'DANGER';
  const isActive = (zone) => location === zone && status !== 'SAFE';
  const activeColor = isDanger ? 'var(--danger)' : 'var(--warning)';
  const activeDim   = isDanger ? 'var(--danger-dim)' : 'var(--warning-dim)';
  const activeBorder= isDanger ? 'var(--danger-border)' : 'var(--warning-border)';

  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <p className="label">Structural Mapping</p>
        {crack === 'YES' && (
          <span className="chip chip-danger" style={{ fontSize: '10px' }}>Fracture Detected</span>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {ZONES.map((z) => {
          const active = isActive(z.id);
          const hov = hovered === z.id;
          return (
            <div
              key={z.id}
              onMouseEnter={() => setHovered(z.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: 'relative',
                borderRadius: '10px',
                padding: '12px 16px',
                background: active ? activeDim : hov ? 'var(--bg-input)' : 'transparent',
                border: `1px solid ${active ? activeBorder : hov ? 'var(--border-hover)' : 'var(--border)'}`,
                transition: 'all 0.35s ease',
                cursor: 'default',
              }}
            >
              {/* Active stripe */}
              <div style={{
                position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
                width: '3px', height: active ? '60%' : '0%',
                background: activeColor, borderRadius: '0 3px 3px 0',
                transition: 'height 0.4s ease',
              }} />

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: '8px' }}>
                <div>
                  <p className="heading" style={{
                    fontSize: '0.8rem',
                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                    margin: '0 0 2px',
                    transition: 'color 0.3s ease',
                  }}>
                    {z.id} Zone
                  </p>
                  <p style={{ fontSize: '11px', color: 'var(--text-label)', margin: 0 }}>{z.label}</p>
                </div>
                {active && (
                  <span className={isDanger ? 'chip chip-danger' : 'chip chip-warn'} style={{ fontSize: '9px' }}>
                    Stress Zone
                  </span>
                )}
              </div>

              {active && (
                <p style={{ paddingLeft: '8px', marginTop: '6px', fontSize: '10px', color: activeColor, margin: '6px 0 0 8px', opacity: 0.8 }}>
                  {z.desc} · {isDanger ? 'Immediate action required' : 'Monitoring elevated'}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
