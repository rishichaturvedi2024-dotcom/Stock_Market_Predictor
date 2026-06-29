'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,  } from 'recharts';

interface DataPoint {
  time: string;
  spx: number;
  pred: number;
}

interface IndexAreaChartProps {
  data: DataPoint[];
  showPrediction: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg p-3 shadow-xl text-xs">
      <p className="font-mono font-semibold text-muted-foreground mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={`tt-${p.dataKey}`} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-muted-foreground">{p.name}:</span>
          <span className="font-mono font-semibold text-foreground">{p.value.toFixed(1)}</span>
        </div>
      ))}
    </div>
  );
};

export default function IndexAreaChart({ data, showPrediction }: IndexAreaChartProps) {
  const minVal = Math.min(...data.map((d) => Math.min(d.spx, d.pred))) - 10;
  const maxVal = Math.max(...data.map((d) => Math.max(d.spx, d.pred))) + 10;

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gradSpx" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="gradPred" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--transformer-color)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="var(--transformer-color)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="time"
          tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          interval={4}
        />
        <YAxis
          domain={[minVal, maxVal]}
          tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => v.toFixed(0)}
          width={52}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="spx"
          name="S&P 500"
          stroke="var(--primary)"
          strokeWidth={2}
          fill="url(#gradSpx)"
          dot={false}
          activeDot={{ r: 4, fill: 'var(--primary)', strokeWidth: 0 }}
        />
        {showPrediction && (
          <Area
            type="monotone"
            dataKey="pred"
            name="AI Prediction"
            stroke="var(--transformer-color)"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            fill="url(#gradPred)"
            dot={false}
            activeDot={{ r: 4, fill: 'var(--transformer-color)', strokeWidth: 0 }}
          />
        )}
      </AreaChart>
    </ResponsiveContainer>
  );
}
