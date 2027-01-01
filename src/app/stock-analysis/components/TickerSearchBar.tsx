'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, ChevronDown } from 'lucide-react';

const TICKERS = ['AAPL', 'NVDA', 'TSLA', 'MSFT', 'AMZN', 'GOOGL', 'META', 'JPM', 'V', 'XOM', 'AMD', 'NFLX', 'CRM', 'INTC', 'PYPL', 'UBER', 'BA', 'GS', 'DIS', 'COIN'];

export function TickerSearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTicker = searchParams.get('ticker') || 'AAPL';
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = TICKERS.filter(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleSelect = (ticker: string) => {
    router.push(`/stock-analysis?ticker=${ticker}`);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 cursor-pointer hover:border-slate-500 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Search size={18} className="text-slate-400" />
        <span className="font-mono font-bold text-slate-100 min-w-[60px] text-left">{currentTicker}</span>
        <ChevronDown size={16} className="text-slate-400 ml-2" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden">
          <div className="p-2 border-b border-slate-800">
            <input
              type="text"
              placeholder="Search ticker..."
              aria-label="Search ticker"
              className="w-full bg-slate-950/50 border border-slate-800 rounded px-3 py-1.5 text-sm font-mono text-slate-200 focus:outline-none focus:border-primary/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
          </div>
          <div className="max-h-60 overflow-y-auto scrollbar-thin">
            {filtered.map(t => (
              <button
                type="button"
                key={t}
                className="w-full px-4 py-2 hover:bg-slate-800 cursor-pointer font-mono text-sm text-slate-300 flex items-center justify-between"
                onClick={() => handleSelect(t)}
              >
                {t}
                {t === currentTicker && <span className="w-2 h-2 rounded-full bg-primary" />}
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="px-4 py-3 text-sm text-slate-400 text-center">No tickers found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
