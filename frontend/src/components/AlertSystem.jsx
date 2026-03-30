import React from 'react';
import { AlertTriangle, ShieldCheck, Zap } from 'lucide-react';

export default function AlertSystem({ status, prediction }) {
  if (!status) return null;

  const cfg = {
    SAFE:    { color: 'var(--safe)',    dim: 'var(--safe-dim)',    border: 'var(--safe-border)',    icon: <ShieldCheck size={16} />, label: 'All Systems Nominal',               chipClass: 'chip chip-safe' },
    WARNING: { color: 'var(--warning)', dim: 'var(--warning-dim)', border: 'var(--warning-border)', icon: <AlertTriangle size={16} />, label: 'Structural Warning — Anomaly Detected', chipClass: 'chip chip-warn' },
    DANGER:  { color: 'var(--danger)',  dim: 'var(--danger-dim)',  border: 'var(--danger-border)',  icon: <Zap size={16} />, label: 'Critical Structural Damage Detected', chipClass: 'chip chip-danger' },
  }[status] || {};

  const animClass = status === 'DANGER' ? 'anim-flash-danger' : status === 'WARNING' ? 'anim-flash-warning' : '';

  return (
    <div
      className={animClass}
      style={{
        background: cfg.dim,
        border: `1px solid ${cfg.border}`,
        borderRadius: '12px',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.5s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Icon */}
        <div style={{
          width: '36px', height: '36px',
          borderRadius: '9px',
          background: cfg.dim, border: `1px solid ${cfg.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: cfg.color, flexShrink: 0,
        }}>
          {cfg.icon}
        </div>

        {/* Text */}
        <div>
          <p className="heading" style={{ fontSize: '0.85rem', color: cfg.color, margin: '0 0 3px', letterSpacing: '0.02em' }}>
            {cfg.label}
          </p>
          <p className="label" style={{ margin: 0, color: 'var(--text-muted)' }}>
            AI Prediction:{' '}
            <span className="mono" style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '10px' }}>{prediction}</span>
          </p>
        </div>
      </div>

      <span className={cfg.chipClass} style={{ flexShrink: 0 }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: cfg.color, display: 'inline-block' }} />
        {status}
      </span>
    </div>
  );
}
