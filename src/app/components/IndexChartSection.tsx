'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { ChartSkeleton } from '@/components/ui/LoadingSkeleton';

const IndexAreaChart = dynamic(() => import('./IndexAreaChart'), {
  ssr: false,
  loading: () => <ChartSkeleton height={220} />,
});

interface IndexChartSectionProps {
  indexData: { time: string; spx: number; pred: number }[];
  metrics: { id: string; label: string; value: string; change: string; pct: string; positive: boolean }[];
}

export default function IndexChartSection({ indexData, metrics }: IndexChartSectionProps) {
  const [showPrediction, setShowPrediction] = useState(true);

  return (
    <div className="bg-card border border-border rounded-xl p-5 card-glow">
      <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">S&P 500 Intraday · AI Prediction Overlay</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', month: 'short', day: 'numeric', year: 'numeric' })} · 7:00 PM – 1:30 AM IST</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPrediction(!showPrediction)}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-lg transition-all duration-150 ${
              showPrediction
                ? 'bg-transformer-subtle text-transformer border-transformer/30'
                : 'text-muted-foreground border-border hover:bg-muted'
            }`}
          >
            <span className="w-2 h-0.5 bg-transformer inline-block rounded" />
            AI Prediction
          </button>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-0.5 bg-primary inline-block rounded" />
            <span className="text-xs text-muted-foreground">Actual</span>
          </div>
        </div>
      </div>
      {/* Metrics row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-border">
        {metrics?.map((m) => (
          <div key={m?.id}>
            <p className="text-2xs text-muted-foreground mb-0.5">{m?.label}</p>
            <p className="font-mono text-sm font-semibold text-foreground">{m?.value}</p>
            <p className={`text-xs font-mono ${m?.positive ? 'text-positive' : 'text-negative'}`}>
              {m?.change} <span className="opacity-70">{m?.pct}</span>
            </p>
          </div>
        ))}
      </div>
      <IndexAreaChart data={indexData} showPrediction={showPrediction} />
    </div>
  );
}
