import React, { useState, useEffect } from 'react';
import { Cpu, Activity, Wifi, WifiOff, Sun, Moon } from 'lucide-react';
import { useTheme } from '../ThemeContext';
import HealthGauge from './HealthGauge';
import StructuralModel from './StructuralModel';
import WaveChart from './WaveChart';
import FFTChart from './FFTChart';
import MultiChartGrid from './MultiChartGrid';
import AnalysisPanel from './AnalysisPanel';
import RecommendationPanel from './RecommendationPanel';
import PredictiveAnalytics from './PredictiveAnalytics';
import HealthBreakdown from './HealthBreakdown';
import DataTable from './DataTable';
import AlertSystem from './AlertSystem';

export default function Dashboard() {
  const { theme, toggle } = useTheme();
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:5000/data');
        if (!res.ok) throw new Error('API failure');
        const json = await res.json();
        setData(json);
        setConnected(true);
        const ts = new Date().toLocaleTimeString([], { hour12: false });
        setLastUpdated(ts);
        setHistory(prev => [...prev, { time: ts, ax: json.ax, health: json.health, deformation: json.deformation }].slice(-50));
      } catch {
        setConnected(false);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    const iv = setInterval(fetchData, 1000);
    return () => clearInterval(iv);
  }, []);

  if (loading || !data) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-page)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--border)', borderTopColor: 'var(--blue)', animation: 'spin 1.2s linear infinite' }} />
        <p className="label">Synchronizing with Backend AI Engine...</p>
      </div>
    );
  }

  const statusColor = data.status === 'DANGER' ? 'var(--danger)' : data.status === 'WARNING' ? 'var(--warning)' : 'var(--safe)';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)', transition: 'background 0.4s ease' }}>

      {/* ── HEADER ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'var(--bg-nav)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}>
        <div style={{ maxWidth: '1700px', margin: '0 auto', padding: '0 24px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>

          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--blue-dim)', border: '1px solid var(--blue-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Cpu style={{ width: '16px', height: '16px', color: 'var(--blue)' }} />
            </div>
            <div>
              <p className="heading" style={{ fontSize: '0.9rem', margin: 0, lineHeight: 1 }}>SHM Engine</p>
              <p className="label" style={{ margin: 0, marginTop: '2px' }}>Structural Intelligence</p>
            </div>
          </div>

          {/* Centre chips */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className={`chip chip-${data.status === 'DANGER' ? 'danger' : data.status === 'WARNING' ? 'warn' : 'safe'}`}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusColor, display: 'inline-block' }} />
              {data.status}
            </span>
            <span className="chip chip-blue" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Activity style={{ width: '11px', height: '11px' }} />
              Health {Math.round(data.health)}%
            </span>
          </div>

          {/* Right controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            {/* Connection */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              {connected
                ? <Wifi style={{ width: '14px', height: '14px', color: 'var(--safe)' }} />
                : <WifiOff style={{ width: '14px', height: '14px', color: 'var(--danger)' }} />}
              <span className="label" style={{ color: connected ? 'var(--safe)' : 'var(--danger)' }}>{connected ? 'Live' : 'Offline'}</span>
            </div>

            {/* Clock */}
            <span
              className="chip chip-blue mono"
              style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em' }}
            >
              {lastUpdated}
            </span>

            {/* Theme toggle */}
            <button
              id="btn-theme-toggle"
              onClick={toggle}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="theme-toggle"
            >
              {theme === 'dark'
                ? <Sun style={{ width: '16px', height: '16px' }} />
                : <Moon style={{ width: '16px', height: '16px' }} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── ALERT ── */}
      <div style={{ maxWidth: '1700px', margin: '0 auto', padding: '12px 24px 0' }}>
        <AlertSystem status={data.status} prediction={data.prediction} />
      </div>

      {/* ── MAIN GRID ── */}
      <main style={{ maxWidth: '1700px', margin: '0 auto', padding: '12px 24px 48px', display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '12px' }}>

          {/* Left col */}
          <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <HealthGauge percentage={data.health} status={data.status} />
            <StructuralModel location={data.location} status={data.status} crack={data.crack} />
            <HealthBreakdown breakdown={data.breakdown} />
          </div>

          {/* Centre col */}
          <div style={{ gridColumn: 'span 6', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <WaveChart data={history} />
            <FFTChart data={data.fft} />
            <MultiChartGrid history={history} />
            <DataTable history={history} />
          </div>

          {/* Right col */}
          <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <AnalysisPanel insights={data.insights} />
            <PredictiveAnalytics prediction={data.prediction} riskLevel={data.riskLevel} confidence={data.confidence} />
            <RecommendationPanel recommendations={data.recommendations} status={data.status} />
          </div>
        </div>
      </main>
    </div>
  );
}
