'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { TickerSearchBar } from './components/TickerSearchBar';
import { StockKPICards } from './components/StockKPICards';
import { PriceChartPanel } from './components/PriceChartPanel';
import { PredictionComparisonTable } from './components/PredictionComparisonTable';
import { ModelConfidenceGauges } from './components/ModelConfidenceGauges';
import { SignalHistoryTimeline } from './components/SignalHistoryTimeline';
import { ArrowUpRight } from 'lucide-react';
import { useLiveMarketData } from '@/hooks/useLiveMarketData';

function StockAnalysisInner() {
  const searchParams = useSearchParams();
  const ticker = searchParams.get('ticker') || 'AAPL';
  const { watchlist } = useLiveMarketData();

  // Find ticker in live data, or fallback
  const stockData = watchlist.find((s) => s.ticker === ticker) || {
    ticker,
    name: `${ticker} Corp.`,
    price: 150.00,
    change: 0.00,
    changePct: 0.00,
  };

  const [timeframe, setTimeframe] = useState('3M');

  return (
    <div className="min-h-full pb-8">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <TickerSearchBar />
          <div>
            <h1 className="text-xl font-bold text-slate-100 flex items-center gap-3">
              {ticker} <span className="text-sm font-normal text-slate-400">{stockData.name}</span>
            </h1>
            <div className="flex items-center gap-3 mt-1 font-mono">
              <span className="text-lg font-bold text-slate-200">${stockData.price.toFixed(2)}</span>
              <span className={`text-sm flex items-center gap-1 ${stockData.change >= 0 ? 'text-positive' : 'text-negative'}`}>
                {stockData.change >= 0 ? <ArrowUpRight size={14} /> : null} 
                {stockData.change >= 0 ? '+' : ''}{stockData.changePct.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
          {['1M', '3M', '6M', '1Y'].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                tf === timeframe ? "bg-slate-800 text-slate-100" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6 flex flex-col gap-6">
        <StockKPICards stock={stockData} />
        
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 flex flex-col gap-6">
            <PriceChartPanel key={`chart-${ticker}`} />
            <PredictionComparisonTable key={`table-${ticker}`} />
          </div>
          
          <div className="flex flex-col gap-6">
            <ModelConfidenceGauges key={`gauges-${ticker}`} />
            <SignalHistoryTimeline key={`history-${ticker}`} ticker={ticker} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StockAnalysisPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400">Loading analysis...</div>}>
      <StockAnalysisInner />
    </Suspense>
  );
}
