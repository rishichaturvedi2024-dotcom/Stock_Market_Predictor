'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

const PriceChart = dynamic(
  () => import('./PriceChart').then((mod) => mod.PriceChart),
  { ssr: false, loading: () => <LoadingSkeleton className="w-full h-[300px]" /> }
);
const RSIChart = dynamic(
  () => import('./RSIChart').then((mod) => mod.RSIChart),
  { ssr: false, loading: () => <LoadingSkeleton className="w-full h-[100px]" /> }
);
const MACDChart = dynamic(
  () => import('./MACDChart').then((mod) => mod.MACDChart),
  { ssr: false, loading: () => <LoadingSkeleton className="w-full h-[100px]" /> }
);

export function PriceChartPanel() {
  const [timeframe, setTimeframe] = useState('3M');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <h3 className="font-bold text-slate-100">Price & Technical Indicators</h3>
        <div className="flex gap-2">
          {['1M', '3M', '6M', '1Y'].map(tf => (
            <button 
              key={tf} 
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${tf === timeframe ? 'bg-primary text-primary-foreground' : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700'}`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col gap-4">
        <div className="relative">
          <PriceChart timeframe={timeframe} key={`price-${timeframe}`} />
          <div className="absolute top-2 left-2 text-xs font-mono text-slate-400">Price</div>
        </div>
        
        <div className="relative">
          <RSIChart timeframe={timeframe} key={`rsi-${timeframe}`} />
          <div className="absolute top-2 left-2 text-xs font-mono text-slate-400">RSI(14)</div>
        </div>
        
        <div className="relative">
          <MACDChart timeframe={timeframe} key={`macd-${timeframe}`} />
          <div className="absolute top-2 left-2 text-xs font-mono text-slate-400">MACD(12,26,9)</div>
        </div>
      </div>
    </div>
  );
}
