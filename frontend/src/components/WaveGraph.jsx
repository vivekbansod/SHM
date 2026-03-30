import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function WaveGraph({ data }) {
  // data is an array of objects: { time: string, ax: number }
  
  return (
    <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-6 shadow-xl w-full h-80 flex flex-col pt-4">
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700">
        <h2 className="text-gray-300 font-bold uppercase tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
          Vibration Analysis (FFT-based)
        </h2>
        <span className="text-xs text-slate-500 font-mono tracking-widest bg-slate-800 px-2 py-1 rounded">
          LIVE DATA STREAM
        </span>
      </div>
      
      <div className="flex-grow w-full relative -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="#64748b" 
              fontSize={12}
              tickLine={false} 
              axisLine={false}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              width={60}
              domain={['dataMin - 1000', 'dataMax + 1000']}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }}
              itemStyle={{ color: '#38bdf8' }}
              labelStyle={{ color: '#94a3b8' }}
            />
            <Line 
              type="monotone" 
              dataKey="ax" 
              stroke="#38bdf8" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: '#38bdf8', stroke: '#0f172a', strokeWidth: 2 }}
              isAnimationActive={true}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
