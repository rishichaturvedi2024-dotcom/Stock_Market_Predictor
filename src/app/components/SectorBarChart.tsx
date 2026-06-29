'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from 'recharts';

interface SectorData {
  id: string;
  sector: string;
  change: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  return (
    <div className="bg-card border border-border rounded-lg p-2 shadow-xl text-xs">
      <p className="text-muted-foreground mb-1">{label}</p>
      <p className={`font-mono font-semibold ${val >= 0 ? 'text-positive' : 'text-negative'}`}>
        {val >= 0 ? '+' : ''}{val.toFixed(2)}%
      </p>
    </div>
  );
};

export default function SectorBarChart({ data }: { data: SectorData[] }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
        <XAxis
          type="number"
          domain={[-2.5, 2.5]}
          tick={{ fontSize: 9, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-mono)' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%`}
        />
        <YAxis
          dataKey="sector"
          type="category"
          tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="change" radius={[0, 2, 2, 0]}>
          {data.map((entry) => (
            <Cell
              key={entry.id}
              fill={entry.change >= 0 ? 'var(--positive)' : 'var(--negative)'}
              fillOpacity={Math.abs(entry.change) / 2.5 * 0.6 + 0.4}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
