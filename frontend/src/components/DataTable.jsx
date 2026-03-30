import React from 'react';

function hColor(h) {
  if (!h) return 'var(--text-muted)';
  if (h < 40) return 'var(--danger)';
  if (h < 70) return 'var(--warning)';
  return 'var(--safe)';
}

export default function DataTable({ history }) {
  const rows = [...history].reverse().slice(0, 12);
  return (
    <div className="card" style={{ padding: '20px', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <p className="heading" style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)', fontWeight: 600 }}>Sensor Telemetry Log</p>
        <span className="label">{history.length} frames</span>
      </div>

      <div style={{ overflowX: 'auto', overflowY: 'auto', maxHeight: '200px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Timestamp', 'Health', 'Vibration (mg)', 'Deform (mm)'].map((col, i) => (
                <th key={col} className="label" style={{ padding: '0 8px 10px', textAlign: i > 1 ? 'right' : 'left', whiteSpace: 'nowrap' }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                style={{
                  borderBottom: '1px solid var(--border)',
                  background: i === 0 ? 'var(--blue-dim)' : 'transparent',
                  transition: 'background 0.2s ease',
                }}
              >
                <td className="mono" style={{ fontSize: '11px', color: 'var(--text-label)', padding: '8px 8px' }}>{row.time}</td>
                <td style={{ padding: '8px 8px' }}>
                  <span className="mono" style={{ fontSize: '12px', fontWeight: 700, color: hColor(row.health) }}>
                    {row.health?.toFixed(1) ?? '--'}
                  </span>
                </td>
                <td className="mono" style={{ fontSize: '11px', color: 'var(--text-secondary)', padding: '8px 8px', textAlign: 'right' }}>
                  {Math.round(row.ax).toLocaleString()}
                </td>
                <td className="mono" style={{ fontSize: '11px', color: 'var(--danger)', padding: '8px 8px', textAlign: 'right', opacity: 0.8 }}>
                  {row.deformation?.toFixed(3) ?? '--'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
