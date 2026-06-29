'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpDown, ExternalLink, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { SignalBadge } from '@/components/ui/SignalBadge';

type Signal = 'BUY' | 'SELL' | 'HOLD';

export interface WatchlistRow {
  id: string;
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePct: number;
  signal: Signal;
  confidence: number;
  target: number;
  rsi: number;
  macd: 'Bullish' | 'Bearish' | 'Neutral';
  agreement: number;
  sector: string;
  starred: boolean;
}

type SortKey = 'ticker' | 'price' | 'changePct' | 'signal' | 'confidence' | 'rsi' | 'agreement';

interface WatchlistTableProps {
  watchlistData: WatchlistRow[];
}

export default function WatchlistTable({ watchlistData }: WatchlistTableProps) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('confidence');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [signalFilter, setSignalFilter] = useState<Signal | 'ALL'>('ALL');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const filtered = watchlistData
    .filter((r) => {
      const matchSearch = r.ticker.toLowerCase().includes(search.toLowerCase()) ||
        r.name.toLowerCase().includes(search.toLowerCase());
      const matchSignal = signalFilter === 'ALL' || r.signal === signalFilter;
      return matchSearch && matchSignal;
    })
    .sort((a, b) => {
      let av: number | string = a[sortKey as keyof WatchlistRow] as number | string;
      let bv: number | string = b[sortKey as keyof WatchlistRow] as number | string;
      if (typeof av === 'string') av = av.toLowerCase();
      if (typeof bv === 'string') bv = bv.toLowerCase();
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown size={11} className="text-muted-foreground ml-1 opacity-40" />;
    return sortDir === 'asc'
      ? <ChevronUp size={11} className="text-primary ml-1" />
      : <ChevronDown size={11} className="text-primary ml-1" />;
  };

  const rsiColor = (rsi: number) => {
    if (rsi >= 70) return 'text-negative';
    if (rsi <= 30) return 'text-positive';
    return 'text-foreground';
  };

  const macdColor = (m: string) => {
    if (m === 'Bullish') return 'text-positive';
    if (m === 'Bearish') return 'text-negative';
    return 'text-muted-foreground';
  };

  const agreementColor = (a: number) => {
    if (a === 100) return 'text-positive';
    if (a >= 67) return 'text-warning';
    return 'text-negative';
  };

  return (
    <div className="bg-card border border-border rounded-xl card-glow">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border flex-wrap">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-semibold text-foreground">Watchlist</h2>
          <span className="text-xs text-muted-foreground font-mono">{filtered.length} stocks</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {/* Signal filter */}
          <div className="flex items-center gap-1 bg-muted border border-border rounded-lg p-1">
            {(['ALL', 'BUY', 'HOLD', 'SELL'] as const).map((s) => (
              <button
                key={`filter-${s}`}
                onClick={() => setSignalFilter(s)}
                className={`px-2 py-0.5 text-xs font-mono font-semibold rounded transition-all duration-150 ${
                  signalFilter === s
                    ? s === 'BUY' ?'bg-signal-buy text-signal-buy'
                      : s === 'SELL' ?'bg-signal-sell text-signal-sell'
                      : s === 'HOLD' ?'bg-signal-hold text-signal-hold' :'bg-secondary text-foreground' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {/* Search */}
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search ticker..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-muted border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring w-36"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-border">
              {[
                { key: 'ticker' as SortKey, label: 'Ticker', sortable: true },
                { key: 'price' as SortKey, label: 'Price', sortable: true },
                { key: 'changePct' as SortKey, label: '1D Change', sortable: true },
                { key: 'signal' as SortKey, label: 'Signal', sortable: true },
                { key: 'confidence' as SortKey, label: 'Confidence', sortable: true },
                { key: 'ticker' as SortKey, label: 'Target', sortable: false },
                { key: 'rsi' as SortKey, label: 'RSI (14)', sortable: true },
                { key: 'ticker' as SortKey, label: 'MACD', sortable: false },
                { key: 'agreement' as SortKey, label: 'Agreement', sortable: true },
              ].map((col, i) => (
                <th
                  key={`th-${col.label}-${i}`}
                  onClick={() => col.sortable && handleSort(col.key)}
                  className={`px-4 py-2.5 text-left text-2xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap ${col.sortable ? 'cursor-pointer hover:text-foreground select-none' : ''}`}
                >
                  <span className="flex items-center">
                    {col.label}
                    {col.sortable && <SortIcon col={col.key} />}
                  </span>
                </th>
              ))}
              <th className="px-4 py-2.5 text-left text-2xs font-semibold uppercase tracking-wider text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr
                key={row.id}
                className="border-b border-border/50 hover:bg-muted/30 transition-colors duration-100 group"
              >
                {/* Ticker */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Star
                      size={12}
                      className={row.starred ? 'text-warning fill-warning' : 'text-muted-foreground/30 group-hover:text-muted-foreground'}
                    />
                    <div>
                      <p className="ticker-tag text-foreground">{row.ticker}</p>
                      <p className="text-2xs text-muted-foreground truncate max-w-[100px]">{row.name}</p>
                    </div>
                  </div>
                </td>
                {/* Price */}
                <td className="px-4 py-3">
                  <span className="font-mono text-sm font-semibold text-foreground">
                    ${row.price.toFixed(2)}
                  </span>
                </td>
                {/* Change */}
                <td className="px-4 py-3">
                  <div className={`flex items-center gap-1 text-xs font-mono font-semibold ${row.change >= 0 ? 'text-positive' : 'text-negative'}`}>
                    {row.change >= 0 ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    <span>{Math.abs(row.changePct).toFixed(2)}%</span>
                  </div>
                </td>
                {/* Signal */}
                <td className="px-4 py-3">
                  <SignalBadge signal={row.signal} />
                </td>
                {/* Confidence */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 min-w-[80px]">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${row.signal === 'BUY' ? 'bg-signal-buy' : row.signal === 'SELL' ? 'bg-signal-sell' : 'bg-signal-hold'}`}
                        style={{ width: `${row.confidence}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono font-semibold text-foreground w-8 text-right">{row.confidence}%</span>
                  </div>
                </td>
                {/* Target */}
                <td className="px-4 py-3">
                  <div>
                    <span className="font-mono text-xs font-semibold text-foreground">${row.target.toFixed(2)}</span>
                    <span className={`ml-1 text-2xs font-mono ${row.target > row.price ? 'text-positive' : 'text-negative'}`}>
                      {row.target > row.price ? '+' : ''}{(((row.target - row.price) / row.price) * 100).toFixed(1)}%
                    </span>
                  </div>
                </td>
                {/* RSI */}
                <td className="px-4 py-3">
                  <span className={`font-mono text-xs font-semibold ${rsiColor(row.rsi)}`}>
                    {row.rsi.toFixed(1)}
                  </span>
                  {row.rsi >= 70 && <span className="ml-1 text-2xs text-negative">(OB)</span>}
                  {row.rsi <= 30 && <span className="ml-1 text-2xs text-positive">(OS)</span>}
                </td>
                {/* MACD */}
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium ${macdColor(row.macd)}`}>{row.macd}</span>
                </td>
                {/* Agreement */}
                <td className="px-4 py-3">
                  <span className={`font-mono text-xs font-bold ${agreementColor(row.agreement)}`}>
                    {row.agreement}%
                  </span>
                  <span className="text-2xs text-muted-foreground ml-1">
                    ({Math.round(row.agreement / 33.4)}/3)
                  </span>
                </td>
                {/* Action */}
                <td className="px-4 py-3">
                  <Link
                    href={`/stock-analysis?ticker=${row.ticker}`}
                    className="opacity-0 group-hover:opacity-100 flex items-center gap-1 px-2 py-1 text-2xs font-medium text-primary bg-primary/10 border border-primary/20 rounded hover:bg-primary/20 transition-all duration-150"
                  >
                    Analyze
                    <ExternalLink size={10} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Search size={32} className="text-muted-foreground mb-3 opacity-40" />
            <p className="text-sm font-medium text-muted-foreground">No stocks match your filters</p>
            <p className="text-xs text-muted-foreground mt-1">Try adjusting your search or signal filter</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-border">
        <span className="text-xs text-muted-foreground font-mono">
          Showing {filtered.length} of {watchlistData.length} stocks
        </span>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((p) => (
            <button
              key={`page-${p}`}
              className={`w-7 h-7 text-xs font-mono rounded transition-all duration-150 ${
                p === 1
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
