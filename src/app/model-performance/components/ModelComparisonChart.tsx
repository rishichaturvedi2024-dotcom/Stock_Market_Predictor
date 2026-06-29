'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function ModelComparisonChart() {
  const data = [
    { metric: 'Tech', LSTM: 84, GRU: 79, Transformer: 65 },
    { metric: 'Finance', LSTM: 76, GRU: 82, Transformer: 58 },
    { metric: 'Energy', LSTM: 68, GRU: 71, Transformer: 62 },
    { metric: 'Health', LSTM: 79, GRU: 76, Transformer: 68 },
    { metric: 'Retail', LSTM: 81, GRU: 77, Transformer: 59 },
  ];

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="metric" 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
            cursor={{ fill: '#334155', opacity: 0.2 }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Bar dataKey="LSTM" fill="var(--lstm-color)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="GRU" fill="var(--gru-color)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Transformer" fill="var(--transformer-color)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
