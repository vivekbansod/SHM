import React from 'react';

const BARS = [
  { key: 'vibrationImpact',  label: 'Vibration Stress',  color: 'var(--blue)',    hex: '#2196f3' },
  { key: 'deformationImpact',label: 'Deformation Load',  color: 'var(--danger)',  hex: '#ef4444' },
  { key: 'crackImpact',      label: 'Fracture Network',  color: '#a855f7',        hex: '#a855f7' },
];

export default function HealthBreakdown({ breakdown }) {
  if (!breakdown) return null;
  const composite = Math.round(
    (breakdown.vibrationImpact + breakdown.deformationImpact + breakdown.crackImpact) / 3
  );

  return (
    <div className="card" style={{ padding: '20px' }}>
      <p className="label" style={{ marginBottom: '16px' }}>Structural Yield Contributors</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {BARS.map(({ key, label, color, hex }) => {
          const val = breakdown[key] ?? 0;
          return (
            <div key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: color }} />
                  <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)' }}>{label}</span>
                </div>
                <span className="mono" style={{ fontSize: '12px', fontWeight: 700, color }}>{val}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${val}%`, background: `linear-gradient(90deg, ${hex}60, ${hex})` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
        <span className="label">Composite Stress Index</span>
        <span className="heading" style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>
          {composite} <span style={{ fontSize: '0.7rem', color: 'var(--text-label)', fontWeight: 400 }}>/ 100</span>
        </span>
      </div>
    </div>
  );
}
