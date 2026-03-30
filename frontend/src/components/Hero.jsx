import React, { useState, useEffect, useRef } from 'react';
import { Zap, ArrowRight, Cpu, Shield, Activity } from 'lucide-react';
import { useTheme } from '../ThemeContext';

const stats = [
  { label: 'Sensor Nodes', value: '2,048' },
  { label: 'AI Accuracy', value: '99.7%' },
  { label: 'Uptime SLA', value: '99.99%' },
];

export default function Hero({ onEnter }) {
  const { theme } = useTheme();
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!heroRef.current) return;
      const r = heroRef.current.getBoundingClientRect();
      setMousePos({ x: ((e.clientX - r.left) / r.width - 0.5) * 40, y: ((e.clientY - r.top) / r.height - 0.5) * 25 });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const isLight = theme === 'light';

  return (
    <div
      ref={heroRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: isLight
          ? 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(29,111,216,0.07) 0%, #f0f4f8 70%)'
          : 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(33,150,243,0.08) 0%, #080c14 70%)',
      }}
    >
      {/* Grid */}
      <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />

      {/* Orb */}
      <div
        style={{
          position: 'absolute',
          width: '500px', height: '500px',
          borderRadius: '50%',
          background: isLight ? 'rgba(29,111,216,0.06)' : 'rgba(33,150,243,0.07)',
          filter: 'blur(80px)',
          top: '50%', left: '50%',
          transition: 'transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94)',
          transform: `translate(calc(-50% + ${mousePos.x}px), calc(-50% + ${mousePos.y}px))`,
          pointerEvents: 'none',
        }}
      />

      {/* Scanner */}
      <div
        className="anim-scan"
        style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent, var(--blue), transparent)`,
          opacity: 0.4,
        }}
      />

      {/* Corner labels */}
      <div style={{ position: 'absolute', top: '20px', left: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Cpu style={{ width: '14px', height: '14px', color: 'var(--blue)' }} />
        <span className="label">SHM Engine v3.0</span>
      </div>
      <div style={{ position: 'absolute', top: '20px', right: '24px', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span className="live-dot" style={{ background: 'var(--safe)' }} />
        <span className="label" style={{ color: 'var(--safe)' }}>Systems Nominal</span>
      </div>

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px', maxWidth: '900px' }}>

        {/* Badge */}
        <div
          className="anim-fade-up"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 18px', borderRadius: '100px', border: '1px solid var(--border)', background: 'var(--bg-card)', marginBottom: '40px' }}
        >
          <Zap style={{ width: '12px', height: '12px', color: 'var(--blue)' }} />
          <span className="label" style={{ letterSpacing: '0.12em' }}>Autonomous Structural Intelligence Platform</span>
        </div>

        {/* Headline */}
        <div className="anim-fade-up" style={{ animationDelay: '80ms', opacity: 0, marginBottom: '20px' }}>
          <h1
            className="heading"
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 6rem)',
              lineHeight: 1.05,
              margin: 0,
            }}
          >
            <span style={{ color: 'var(--text-primary)' }}>Structural</span>
            <br />
            <span style={{ color: 'var(--blue)' }}>Intelligence</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className="anim-fade-up"
          style={{
            animationDelay: '160ms', opacity: 0,
            color: 'var(--text-secondary)',
            fontSize: '1.05rem',
            lineHeight: 1.7,
            maxWidth: '520px',
            margin: '0 auto 48px',
          }}
        >
          Real-time AI-powered monitoring with predictive failure analytics,
          multi-layer sensor fusion, and autonomous anomaly detection.
        </p>

        {/* CTA */}
        <div className="anim-fade-up" style={{ animationDelay: '240ms', opacity: 0, marginBottom: '60px' }}>
          <button
            id="btn-initialize"
            onClick={onEnter}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 32px',
              borderRadius: '100px',
              border: `1px solid ${hovered ? 'transparent' : 'var(--blue)'}`,
              background: hovered ? 'var(--blue)' : 'var(--blue-dim)',
              color: hovered ? '#fff' : 'var(--blue)',
              cursor: 'pointer',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: '0.95rem',
              letterSpacing: '0.02em',
              transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
              boxShadow: hovered ? `0 0 32px var(--blue-glow), 0 8px 24px rgba(0,0,0,0.2)` : 'none',
              transform: hovered ? 'scale(1.04)' : 'scale(1)',
            }}
          >
            <Shield style={{ width: '16px', height: '16px' }} />
            Initialize Diagnostics
            <ArrowRight style={{ width: '16px', height: '16px', transform: hovered ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 0.3s ease' }} />
          </button>
        </div>

        {/* Stats */}
        <div
          className="anim-fade-up"
          style={{
            animationDelay: '360ms', opacity: 0,
            display: 'flex',
            justifyContent: 'center',
            gap: '48px',
          }}
        >
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <p className="heading" style={{ fontSize: '1.8rem', margin: '0 0 4px', color: 'var(--text-primary)' }}>{s.value}</p>
              <p className="label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ position: 'absolute', bottom: '20px', left: '24px', right: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '24px' }}>
          {['FFT Analysis', 'Sensor Fusion', 'Predictive ML'].map(t => (
            <span key={t} className="label" style={{ opacity: 0.4 }}>{t}</span>
          ))}
        </div>
        <Activity style={{ width: '16px', height: '16px', color: 'var(--blue)', opacity: 0.4 }} />
      </div>
    </div>
  );
}
