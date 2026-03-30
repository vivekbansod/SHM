import React, { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

const BOOT_LINES = [
  { text: '> SHM Engine v3.0 — boot sequence initiated', color: 'var(--text-muted)', delay: 0 },
  { text: '> Establishing uplink to 2,048 sensor nodes...', color: 'var(--text-muted)', delay: 300 },
  { text: '> Node validation [2048/2048] ━━━━━━━━━━ PASS', color: 'var(--text-secondary)', delay: 700 },
  { text: '> Calibrating FFT spectrum analyzer (100Hz)', color: 'var(--text-secondary)', delay: 1100 },
  { text: '> Neural weights loaded ━━━━━━━━━━ 100%', color: 'var(--text-secondary)', delay: 1500 },
  { text: '> Sensor fusion pipeline: ACTIVE', color: 'var(--blue)', delay: 1900 },
  { text: '> Predictive AI engine: ONLINE', color: 'var(--blue)', delay: 2200 },
  { text: '> All systems nominal. Entering dashboard...', color: 'var(--safe)', delay: 2600 },
];

export default function BootSequence({ onComplete }) {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timers = BOOT_LINES.map((line, i) =>
      setTimeout(() => {
        setLines(p => [...p, line]);
        setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100));
      }, line.delay + 200)
    );
    timers.push(setTimeout(() => onComplete(), 3600));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      style={{
        width: '100%', height: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg-page)',
        position: 'relative',
      }}
    >
      <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
      <div className="anim-scan" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, var(--blue), transparent)', opacity: 0.5 }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '620px', padding: '0 24px' }}>

        {/* Terminal window */}
        <div className="card" style={{ overflow: 'hidden' }}>

          {/* Title bar */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--bg-input)',
          }}>
            <div style={{ display: 'flex', gap: '7px' }}>
              <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ef4444', opacity: 0.8 }} />
              <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#f59e0b', opacity: 0.8 }} />
              <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#22c55e', opacity: 0.8 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Terminal style={{ width: '12px', height: '12px', color: 'var(--text-label)' }} />
              <span className="label" style={{ fontSize: '9px' }}>shm-diagnostics — bash</span>
            </div>
            <div style={{ width: '60px' }} />
          </div>

          {/* Terminal body */}
          <div style={{ padding: '24px', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {lines.map((line, i) => (
                <p
                  key={i}
                  className="anim-slide-in mono"
                  style={{
                    margin: '0 0 8px',
                    fontSize: '13px',
                    lineHeight: 1.6,
                    color: line.color,
                    animationDelay: `${i * 20}ms`,
                    opacity: 0,
                  }}
                >
                  {line.text}
                </p>
              ))}
              <span className="anim-blink mono" style={{ fontSize: '14px', color: 'var(--blue)' }}>▌</span>
            </div>

            {/* Progress */}
            <div style={{ marginTop: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span className="label">Boot Progress</span>
                <span className="label mono" style={{ color: progress === 100 ? 'var(--safe)' : 'var(--blue)' }}>{progress}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${progress}%`,
                    background: progress === 100
                      ? 'linear-gradient(90deg, var(--safe), var(--blue))'
                      : 'linear-gradient(90deg, var(--blue), #818cf8)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="label" style={{ textAlign: 'center', marginTop: '20px', opacity: 0.4 }}>
          Initializing AI Pipeline · Please wait
        </p>
      </div>
    </div>
  );
}
