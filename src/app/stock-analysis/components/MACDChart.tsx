'use client';

import { useMemo } from 'react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function MACDChart({ timeframe = '3M' }: { timeframe?: string }) {
  const data = useMemo(() => {
    let macd = 0;
    let signal = 0;
    const days = timeframe === '1M' ? 30 : timeframe === '6M' ? 180 : timeframe === '1Y' ? 365 : 90;
    const now = new Date();
    
    return Array.from({ length: days }).map((_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (days - 1 - i));
      macd += (Math.random() - 0.5) * 0.5;
      signal += (macd - signal) * 0.2;
      const hist = macd - signal;
      return { 
        time: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), 
        macd, 
        signal, 
        hist 
      };
    });
  }, [timeframe]);

  return (
    <div className="w-full h-[100px]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="time" hide />
          <YAxis 
            domain={['auto', 'auto']} 
            stroke="#64748b" 
            fontSize={10} 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
            formatter={(value: any, name: any) => [Number(value).toFixed(2), name === 'hist' ? 'Histogram' : name === 'macd' ? 'MACD' : 'Signal']}
            labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
          />
          <Bar dataKey="hist" maxBarSize={4}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.hist >= 0 ? 'var(--positive)' : 'var(--negative)'} opacity={0.6} />
            ))}
          </Bar>
          <Line type="monotone" dataKey="macd" stroke="var(--primary)" strokeWidth={1.5} dot={false} />
          <Line type="monotone" dataKey="signal" stroke="#f59e0b" strokeWidth={1.5} dot={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
