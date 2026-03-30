import React from 'react';

const SEV = {
  RED:    { color: 'var(--danger)',  dim: 'var(--danger-dim)',  border: 'var(--danger-border)',  label: 'Critical' },
  YELLOW: { color: 'var(--warning)', dim: 'var(--warning-dim)', border: 'var(--warning-border)', label: 'Warning' },
  BLUE:   { color: 'var(--blue)',    dim: 'var(--blue-dim)',    border: 'rgba(33,150,243,0.2)',   label: 'Info' },
};

export default function AnalysisPanel({ insights = [] }) {
  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <p className="heading" style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)', fontWeight: 600 }}>AI Analysis Engine</p>
        <span className="chip chip-blue" style={{ fontSize: '9px' }}>
          <span className="live-dot" style={{ background: 'var(--blue)', width: '5px', height: '5px' }} />
          Live
        </span>
      </div>

      <div style={{ overflowY: 'auto', maxHeight: '220px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {insights.map((ins, i) => {
          const c = SEV[ins.severity] || SEV.BLUE;
          return (
            <div
              key={i}
              className="anim-slide-in"
              style={{
                padding: '10px 12px',
                borderRadius: '8px',
                background: c.dim,
                border: `1px solid ${c.border}`,
                display: 'flex', gap: '10px', alignItems: 'flex-start',
                animationDelay: `${i * 60}ms`,
                opacity: 0,
              }}
            >
              <div style={{ paddingTop: '4px', flexShrink: 0 }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: c.color }} />
              </div>
              <div>
                <span className="label" style={{ display: 'block', color: c.color, marginBottom: '3px' }}>{c.label}</span>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>{ins.msg}</p>
              </div>
            </div>
          );
        })}
        {!insights.length && <p className="label" style={{ textAlign: 'center', padding: '20px 0' }}>Awaiting telemetry...</p>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
        <span className="label">{insights.length} insight{insights.length !== 1 ? 's' : ''}</span>
        <div style={{ display: 'flex', gap: '4px' }}>
          {['RED','YELLOW','BLUE'].map(s => {
            const cnt = insights.filter(i => i.severity === s).length;
            if (!cnt) return null;
            const c = SEV[s];
            return <span key={s} className="chip" style={{ fontSize: '9px', color: c.color, background: c.dim, borderColor: c.border, padding: '1px 6px' }}>{cnt}</span>;
          })}
        </div>
      </div>
    </div>
  );
}
