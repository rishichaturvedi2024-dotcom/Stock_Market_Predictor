'use client';

import React, { useState } from 'react';
import { RefreshCw, Download, Filter } from 'lucide-react';

export default function DashboardHeader() {
  const [timeframe, setTimeframe] = useState('1D');

  return (
    <div className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b border-border px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="max-w-screen-2xl mx-auto min-h-14 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold text-foreground">Market Dashboard</h1>
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-positive-subtle border border-positive/20 rounded-full">
            <div className="live-dot" />
            <span className="text-2xs font-mono font-semibold text-positive">SIMULATED</span>
          </div>
          <span className="hidden sm:block text-xs text-muted-foreground font-mono">
            {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })} IST
          </span>
        </div>
        <div className="flex items-center gap-2">
          {/* Timeframe selector */}
          <div className="hidden md:flex items-center gap-1 bg-muted border border-border rounded-lg p-1">
            {['1D', '5D', '1M', '3M', '1Y']?.map((tf) => (
              <button
                key={`tf-${tf}`}
                onClick={() => setTimeframe(tf)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-all duration-150
                  ${tf === timeframe ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'}
                `}
              >
                {tf}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground bg-muted border border-border rounded-lg hover:bg-secondary hover:text-foreground transition-all duration-150">
            <Filter size={13} />
            <span className="hidden sm:inline">Filter</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground bg-muted border border-border rounded-lg hover:bg-secondary hover:text-foreground transition-all duration-150">
            <Download size={13} />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-positive bg-positive-subtle border border-positive/20 rounded-lg hover:bg-positive/15 transition-all duration-150">
            <RefreshCw size={13} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>
    </div>
  );
}
