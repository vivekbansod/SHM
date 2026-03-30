import React, { useState, useEffect } from 'react';
import { ThemeContext } from './ThemeContext';
import Hero from './components/Hero';
import BootSequence from './components/BootSequence';
import Dashboard from './components/Dashboard';

function App() {
  const [stage, setStage] = useState('HERO');
  const [theme, setTheme] = useState('dark');

  // Apply theme to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.style.backgroundColor = theme === 'dark' ? '#14151D' : '#f0f4f8';
  }, [theme]);

  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      <div
        data-theme={theme}
        style={{
          minHeight: '100vh',
          background: 'var(--bg-page)',
          color: 'var(--text-primary)',
          overflowX: 'hidden',
          transition: 'background 0.4s ease, color 0.4s ease',
        }}
      >
        {stage === 'HERO' && (
          <div className="anim-fade-in">
            <Hero onEnter={() => setStage('BOOT')} />
          </div>
        )}
        {stage === 'BOOT' && (
          <div className="anim-fade-in">
            <BootSequence onComplete={() => setStage('DASHBOARD')} />
          </div>
        )}
        {stage === 'DASHBOARD' && (
          <div className="anim-fade-in">
            <Dashboard />
          </div>
        )}
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
