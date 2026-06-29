'use client';

import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function PriceChart({ timeframe = '3M' }: { timeframe?: string }) {
  const data = useMemo(() => {
    let current = 150;
    const days = timeframe === '1M' ? 30 : timeframe === '6M' ? 180 : timeframe === '1Y' ? 365 : 90;
    const now = new Date();
    
    // Generate backwards
    const points = Array.from({ length: days }).map((_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (days - 1 - i));
      current += (Math.random() - 0.48) * 3;
      return { 
        time: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), 
        price: current 
      };
    });
    return points;
  }, [timeframe]);

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#64748b" 
            fontSize={10} 
            tickLine={false}
            axisLine={false}
            minTickGap={30}
            dy={10}
          />
          <YAxis 
            domain={['auto', 'auto']} 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value.toFixed(0)}`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
            formatter={(value: any) => [`$${Number(value).toFixed(2)}`, 'Price']}
            labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
          />
          <Line type="monotone" dataKey="price" stroke="var(--primary)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
