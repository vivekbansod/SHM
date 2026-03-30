import React from 'react';

export default function CircularHealth({ percentage }) {
  // SVG Math for circular progress
  const size = 200;
  const strokeWidth = 16;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference - (percentage / 100) * circumference;

  // Color logic matching backend
  let color = "#10b981"; // SAFE green
  if (percentage >= 40 && percentage < 70) color = "#f59e0b"; // WARNING yellow
  if (percentage < 40) color = "#ef4444"; // DANGER red

  return (
    <div className="relative flex items-center justify-center p-6 bg-[#1e293b] rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.3)] border border-[#334155] h-full transition-colors duration-500">
      <div className="absolute top-4 left-6">
        <h2 className="text-gray-400 font-semibold tracking-wide uppercase text-sm">Overall Health</h2>
      </div>
      
      <svg className="transform -rotate-90 w-48 h-48 mt-4 transition-transform duration-700 ease-out hover:scale-105">
        {/* Background track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="#334155"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={progressOffset}
          fill="none"
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out drop-shadow-lg"
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      
      {/* Center Text */}
      <div className="absolute flex flex-col items-center justify-center mt-4">
        <span className="text-5xl font-bold font-mono text-white tracking-tighter" style={{ textShadow: `0 0 10px ${color}` }}>
          {percentage}
          <span className="text-2xl text-gray-400 opacity-80">%</span>
        </span>
      </div>
    </div>
  );
}
