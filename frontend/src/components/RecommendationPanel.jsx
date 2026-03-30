import React from 'react';
import { ShieldAlert, AlertOctagon, ArrowRight } from 'lucide-react';

export default function RecommendationPanel({ recommendations = [], status }) {
  const isDanger  = status === 'DANGER';
  const isWarning = status === 'WARNING';
  const iconColor = isDanger ? 'var(--danger)' : isWarning ? 'var(--warning)' : 'var(--blue)';
  const chipClass = isDanger ? 'chip chip-danger' : isWarning ? 'chip chip-warn' : 'chip chip-safe';

  return (
    <div className="card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: isDanger ? 'var(--danger-dim)' : isWarning ? 'var(--warning-dim)' : 'var(--blue-dim)', border: `1px solid ${iconColor}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {isDanger ? <AlertOctagon size={14} style={{ color: iconColor }} /> : <ShieldAlert size={14} style={{ color: iconColor }} />}
        </div>
        <p className="heading" style={{ fontSize: '0.85rem', margin: 0, flex: 1, color: 'var(--text-secondary)', fontWeight: 600 }}>AI Recommendations</p>
        <span className={chipClass} style={{ fontSize: '9px', flexShrink: 0 }}>{status}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', overflowY: 'auto', maxHeight: '220px' }}>
        {recommendations.map((rec, i) => {
          const urgent = rec.toUpperCase().startsWith('INITIATE') || rec.toUpperCase().startsWith('EVACUATE');
          return (
            <div
              key={i}
              className="anim-fade-up"
              style={{
                display: 'flex', alignItems: 'flex-start', gap: '10px',
                padding: '10px 12px', borderRadius: '8px',
                background: urgent ? 'var(--danger-dim)' : 'var(--bg-input)',
                border: `1px solid ${urgent ? 'var(--danger-border)' : 'var(--border)'}`,
                animationDelay: `${i * 70}ms`, opacity: 0,
              }}
            >
              <ArrowRight size={13} style={{ color: urgent ? 'var(--danger)' : iconColor, flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: '12px', fontWeight: urgent ? 600 : 400, color: urgent ? 'var(--danger)' : 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                {rec}
              </p>
            </div>
          );
        })}
        {!recommendations.length && <p className="label" style={{ textAlign: 'center', padding: '16px 0' }}>No actions recommended</p>}
      </div>

      <p className="label" style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border)', opacity: 0.6 }}>
        {recommendations.length} action{recommendations.length !== 1 ? 's' : ''} · AI-generated · 1s refresh
      </p>
    </div>
  );
}
