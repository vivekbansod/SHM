import React from 'react';
import { Activity, Target, Clock, AlertTriangle } from 'lucide-react';

function getRisk(level) {
  if (level === 'HIGH')   return { color: 'var(--danger)',  dim: 'var(--danger-dim)',  border: 'var(--danger-border)',  cls: 'chip chip-danger' };
  if (level === 'MEDIUM') return { color: 'var(--warning)', dim: 'var(--warning-dim)', border: 'var(--warning-border)', cls: 'chip chip-warn' };
  return                         { color: 'var(--safe)',    dim: 'var(--safe-dim)',    border: 'var(--safe-border)',    cls: 'chip chip-safe' };
}

export default function PredictiveAnalytics({ prediction, riskLevel, confidence }) {
  const r = getRisk(riskLevel);
  const confNum = parseInt(confidence) || 0;

  return (
    <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <p className="heading" style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)', fontWeight: 600 }}>Predictive Analytics</p>

      {/* Risk + Confidence tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {/* Risk */}
        <div style={{ padding: '14px', borderRadius: '10px', background: r.dim, border: `1px solid ${r.border}`, textAlign: 'center' }}>
          {riskLevel === 'HIGH' ? <AlertTriangle size={18} style={{ color: r.color, marginBottom: '6px' }} /> : <Activity size={18} style={{ color: r.color, marginBottom: '6px' }} />}
          <p className="heading" style={{ fontSize: '1rem', margin: '0 0 4px', color: r.color }}>{riskLevel}</p>
          <p className="label">Risk Profile</p>
        </div>
        {/* Confidence */}
        <div style={{ padding: '14px', borderRadius: '10px', background: 'var(--blue-dim)', border: '1px solid var(--blue-glow)', textAlign: 'center' }}>
          <Target size={18} style={{ color: 'var(--blue)', marginBottom: '6px' }} />
          <p className="heading mono" style={{ fontSize: '1rem', margin: '0 0 4px', color: 'var(--blue)' }}>{confidence}</p>
          <p className="label">AI Confidence</p>
        </div>
      </div>

      {/* Confidence bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span className="label">Model Certainty</span>
          <span className="label mono" style={{ color: 'var(--blue)' }}>{confidence}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${confNum}%`, background: 'linear-gradient(90deg, var(--blue), #818cf8)' }} />
        </div>
      </div>

      {/* RUL Block */}
      <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-input)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(129,140,248,0.1)', border: '1px solid rgba(129,140,248,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Clock size={15} style={{ color: '#818cf8' }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p className="label" style={{ margin: '0 0 4px' }}>Remaining Useful Life</p>
          <p className="heading" style={{ fontSize: '0.9rem', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{prediction}</p>
        </div>
      </div>
    </div>
  );
}
