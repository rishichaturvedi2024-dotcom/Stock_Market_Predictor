'use client';

import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ReferenceLine, Tooltip, ResponsiveContainer } from 'recharts';

export function RSIChart({ timeframe = '3M' }: { timeframe?: string }) {
  const data = useMemo(() => {
    let current = 50;
    const days = timeframe === '1M' ? 30 : timeframe === '6M' ? 180 : timeframe === '1Y' ? 365 : 90;
    const now = new Date();
    
    return Array.from({ length: days }).map((_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (days - 1 - i));
      current += (Math.random() - 0.5) * 10;
      current = Math.max(10, Math.min(90, current));
      return { 
        time: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), 
        rsi: current 
      };
    });
  }, [timeframe]);

  return (
    <div className="w-full h-[100px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="time" hide />
          <YAxis 
            domain={[0, 100]} 
            ticks={[30, 70]}
            stroke="#64748b" 
            fontSize={10} 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
            formatter={(value: any) => [Number(value).toFixed(1), 'RSI']}
            labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
          />
          <ReferenceLine y={70} stroke="var(--negative)" strokeDasharray="3 3" opacity={0.5} />
          <ReferenceLine y={30} stroke="var(--positive)" strokeDasharray="3 3" opacity={0.5} />
          <Line type="monotone" dataKey="rsi" stroke="var(--gru-color)" strokeWidth={1.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
