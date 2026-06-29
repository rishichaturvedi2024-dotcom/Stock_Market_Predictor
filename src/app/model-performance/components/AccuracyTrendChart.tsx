'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-3 shadow-xl text-xs">
      <p className="font-mono font-semibold text-muted-foreground mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={`acc-tt-${p.dataKey}`} className="flex items-center gap-3 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-muted-foreground w-20">{p.name}</span>
          <span className={`font-mono font-semibold ${p.value > 2.5 ? 'text-warning' : p.value > 2 ? 'text-foreground' : 'text-positive'}`}>
            {p.value.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  );
};

export default function AccuracyTrendChart({ data }: { data?: any[] }) {
  // Add a fallback in case data is undefined
  const defaultData = [
    { date: '1', lstm: 1.5, gru: 1.8, transformer: 2.1 },
    { date: '2', lstm: 1.4, gru: 1.7, transformer: 2.3 },
    { date: '3', lstm: 1.6, gru: 1.6, transformer: 2.6 },
    { date: '4', lstm: 1.5, gru: 1.8, transformer: 2.8 },
  ];
  const chartData = data || defaultData;
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          interval={2}
        />
        <YAxis
          domain={[1.2, 3.5]}
          tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${v.toFixed(1)}%`}
          width={40}
        />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine y={2.5} stroke="var(--warning)" strokeDasharray="4 3" strokeOpacity={0.6} label={{ value: 'Retrain threshold', position: 'insideTopRight', fontSize: 9, fill: 'var(--warning)' }} />
        <Line type="monotone" dataKey="lstm" name="LSTM" stroke="var(--lstm-color)" strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
        <Line type="monotone" dataKey="gru" name="GRU" stroke="var(--gru-color)" strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
        <Line type="monotone" dataKey="transformer" name="Transformer" stroke="var(--transformer-color)" strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
