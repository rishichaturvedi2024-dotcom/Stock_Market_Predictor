'use client';

import { useState, useEffect } from 'react';
import type { SignalType, ModelType } from '@/components/ui/types';

type Signal = 'BUY' | 'SELL' | 'HOLD';

interface WatchlistRow {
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

const initialWatchlist: WatchlistRow[] = [
  { id: 'wl-aapl', ticker: 'AAPL', name: 'Apple Inc.', price: 214.32, change: 3.18, changePct: 1.51, signal: 'BUY', confidence: 87, target: 228.40, rsi: 58.4, macd: 'Bullish', agreement: 100, sector: 'Technology', starred: true },
  { id: 'wl-nvda', ticker: 'NVDA', name: 'NVIDIA Corp.', price: 487.61, change: 12.44, changePct: 2.62, signal: 'BUY', confidence: 92, target: 521.00, rsi: 64.7, macd: 'Bullish', agreement: 100, sector: 'Technology', starred: true },
  { id: 'wl-msft', ticker: 'MSFT', name: 'Microsoft Corp.', price: 432.18, change: -1.92, changePct: -0.44, signal: 'HOLD', confidence: 71, target: 441.50, rsi: 52.1, macd: 'Neutral', agreement: 67, sector: 'Technology', starred: false },
  { id: 'wl-tsla', ticker: 'TSLA', name: 'Tesla Inc.', price: 176.43, change: -4.87, changePct: -2.69, signal: 'SELL', confidence: 78, target: 162.00, rsi: 38.2, macd: 'Bearish', agreement: 100, sector: 'Consumer Disc.', starred: false },
  { id: 'wl-amzn', ticker: 'AMZN', name: 'Amazon.com Inc.', price: 198.74, change: 2.31, changePct: 1.17, signal: 'BUY', confidence: 83, target: 212.30, rsi: 61.3, macd: 'Bullish', agreement: 100, sector: 'Consumer Disc.', starred: true },
  { id: 'wl-googl', ticker: 'GOOGL', name: 'Alphabet Inc.', price: 178.22, change: 1.04, changePct: 0.59, signal: 'BUY', confidence: 76, target: 188.50, rsi: 55.8, macd: 'Bullish', agreement: 67, sector: 'Communication', starred: false },
  { id: 'wl-meta', ticker: 'META', name: 'Meta Platforms', price: 521.87, change: 8.92, changePct: 1.74, signal: 'BUY', confidence: 89, target: 548.00, rsi: 63.2, macd: 'Bullish', agreement: 100, sector: 'Communication', starred: false },
  { id: 'wl-jpm', ticker: 'JPM', name: 'JPMorgan Chase', price: 218.43, change: -0.67, changePct: -0.31, signal: 'HOLD', confidence: 65, target: 222.10, rsi: 49.7, macd: 'Neutral', agreement: 33, sector: 'Financials', starred: false },
  { id: 'wl-v', ticker: 'V', name: 'Visa Inc.', price: 287.14, change: 1.88, changePct: 0.66, signal: 'HOLD', confidence: 68, target: 292.80, rsi: 53.4, macd: 'Neutral', agreement: 67, sector: 'Financials', starred: false },
  { id: 'wl-xom', ticker: 'XOM', name: 'ExxonMobil Corp.', price: 112.67, change: -2.43, changePct: -2.11, signal: 'SELL', confidence: 74, target: 104.50, rsi: 35.8, macd: 'Bearish', agreement: 100, sector: 'Energy', starred: false },
  { id: 'wl-amd', ticker: 'AMD', name: 'Advanced Micro Devices', price: 168.54, change: 4.21, changePct: 2.56, signal: 'BUY', confidence: 85, target: 182.00, rsi: 62.1, macd: 'Bullish', agreement: 100, sector: 'Technology', starred: true },
  { id: 'wl-nflx', ticker: 'NFLX', name: 'Netflix Inc.', price: 712.38, change: 9.14, changePct: 1.30, signal: 'BUY', confidence: 80, target: 741.00, rsi: 60.4, macd: 'Bullish', agreement: 100, sector: 'Communication', starred: false },
  { id: 'wl-crm', ticker: 'CRM', name: 'Salesforce Inc.', price: 298.76, change: -3.12, changePct: -1.03, signal: 'HOLD', confidence: 67, target: 305.20, rsi: 47.8, macd: 'Neutral', agreement: 67, sector: 'Technology', starred: false },
  { id: 'wl-intc', ticker: 'INTC', name: 'Intel Corp.', price: 31.42, change: -0.88, changePct: -2.72, signal: 'SELL', confidence: 72, target: 28.80, rsi: 33.6, macd: 'Bearish', agreement: 100, sector: 'Technology', starred: false },
  { id: 'wl-pypl', ticker: 'PYPL', name: 'PayPal Holdings', price: 74.18, change: 1.43, changePct: 1.97, signal: 'BUY', confidence: 77, target: 80.50, rsi: 57.2, macd: 'Bullish', agreement: 67, sector: 'Financials', starred: false },
  { id: 'wl-uber', ticker: 'UBER', name: 'Uber Technologies', price: 82.64, change: 2.07, changePct: 2.57, signal: 'BUY', confidence: 81, target: 90.20, rsi: 59.8, macd: 'Bullish', agreement: 100, sector: 'Consumer Disc.', starred: false },
  { id: 'wl-ba', ticker: 'BA', name: 'Boeing Co.', price: 187.32, change: -5.44, changePct: -2.82, signal: 'SELL', confidence: 76, target: 174.00, rsi: 36.4, macd: 'Bearish', agreement: 100, sector: 'Industrials', starred: false },
  { id: 'wl-gs', ticker: 'GS', name: 'Goldman Sachs', price: 512.87, change: 3.64, changePct: 0.71, signal: 'HOLD', confidence: 69, target: 524.00, rsi: 51.3, macd: 'Neutral', agreement: 33, sector: 'Financials', starred: false },
  { id: 'wl-dis', ticker: 'DIS', name: 'Walt Disney Co.', price: 108.43, change: 1.22, changePct: 1.14, signal: 'BUY', confidence: 73, target: 116.50, rsi: 54.7, macd: 'Bullish', agreement: 67, sector: 'Communication', starred: false },
  { id: 'wl-coin', ticker: 'COIN', name: 'Coinbase Global', price: 241.56, change: 11.32, changePct: 4.92, signal: 'BUY', confidence: 79, target: 268.00, rsi: 66.3, macd: 'Bullish', agreement: 100, sector: 'Financials', starred: true },
];

const initialIndexData = [
  { time: '09:30', spx: 5218.4, pred: 5222.1 },
  { time: '09:45', spx: 5224.7, pred: 5228.3 },
  { time: '10:00', spx: 5231.2, pred: 5235.0 },
  { time: '10:15', spx: 5228.9, pred: 5230.1 },
  { time: '10:30', spx: 5219.6, pred: 5221.8 },
  { time: '10:45', spx: 5214.3, pred: 5217.5 },
  { time: '11:00', spx: 5221.8, pred: 5225.6 },
  { time: '11:15', spx: 5238.4, pred: 5240.2 },
  { time: '11:30', spx: 5244.9, pred: 5246.8 },
  { time: '11:45', spx: 5251.3, pred: 5253.1 },
  { time: '12:00', spx: 5248.7, pred: 5250.9 },
  { time: '12:15', spx: 5242.1, pred: 5244.7 },
  { time: '12:30', spx: 5239.8, pred: 5241.3 },
  { time: '12:45', spx: 5245.6, pred: 5248.2 },
  { time: '13:00', spx: 5252.4, pred: 5254.9 },
  { time: '13:15', spx: 5261.7, pred: 5263.5 },
  { time: '13:30', spx: 5258.3, pred: 5260.1 },
  { time: '13:45', spx: 5264.9, pred: 5267.4 },
  { time: '14:00', spx: 5271.2, pred: 5273.8 },
  { time: '14:15', spx: 5268.7, pred: 5270.5 },
  { time: '14:30', spx: 5275.4, pred: 5278.1 },
  { time: '14:45', spx: 5281.8, pred: 5284.3 },
  { time: '15:00', spx: 5279.2, pred: 5281.7 },
  { time: '15:15', spx: 5285.6, pred: 5288.2 },
  { time: '15:30', spx: 5291.4, pred: 5293.9 },
  { time: '15:45', spx: 5288.9, pred: 5291.4 },
  { time: '16:00', spx: 5294.3, pred: 5296.8 },
];

const initialMetrics = [
  { id: 'metric-spx', label: 'S&P 500', value: '5,294.3', change: '+76.2', pct: '+1.46%', positive: true },
  { id: 'metric-pred', label: 'AI Prediction', value: '5,296.8', change: '+2.5', pct: 'vs actual', positive: true },
  { id: 'metric-vix', label: 'VIX', value: '14.82', change: '-1.34', pct: '-8.29%', positive: false },
  { id: 'metric-vol', label: 'Volume', value: '3.24B', change: '+12%', pct: 'vs avg', positive: true },
];

const initialSignals: {id: string, ticker: string, signal: SignalType, confidence: number, model: ModelType, time: string, note: string}[] = [
  { id: 'sig-001', ticker: 'NVDA', signal: 'BUY', confidence: 92, model: 'Transformer', time: '16:28', note: 'Breakout above 200-day MA confirmed' },
  { id: 'sig-002', ticker: 'META', signal: 'BUY', confidence: 89, model: 'LSTM', time: '16:21', note: 'RSI recovery + MACD golden cross' },
  { id: 'sig-003', ticker: 'AAPL', signal: 'BUY', confidence: 87, model: 'GRU', time: '16:15', note: 'Support held at $210, momentum building' },
  { id: 'sig-004', ticker: 'XOM', signal: 'SELL', confidence: 74, model: 'LSTM', time: '15:58', note: 'RSI at 35.8, Bollinger lower band breach' },
  { id: 'sig-005', ticker: 'TSLA', signal: 'SELL', confidence: 78, model: 'Transformer', time: '15:44', note: 'Death cross forming, volume surge on down' },
  { id: 'sig-006', ticker: 'MSFT', signal: 'HOLD', confidence: 71, model: 'GRU', time: '15:30', note: 'Sideways consolidation, await breakout' },
  { id: 'sig-007', ticker: 'AMZN', signal: 'BUY', confidence: 83, model: 'Transformer', time: '15:12', note: 'Strong earnings momentum continuation' },
  { id: 'sig-008', ticker: 'JPM', signal: 'HOLD', confidence: 65, model: 'LSTM', time: '14:55', note: 'Mixed signals across models, wait for clarity' },
];

const initialSectorData = [
  { id: 'sec-tech', sector: 'Technology', change: 1.84 },
  { id: 'sec-comm', sector: 'Communication', change: 1.21 },
  { id: 'sec-cons', sector: 'Consumer Disc.', change: -0.87 },
  { id: 'sec-fin', sector: 'Financials', change: 0.23 },
  { id: 'sec-energy', sector: 'Energy', change: -1.64 },
  { id: 'sec-health', sector: 'Healthcare', change: 0.52 },
  { id: 'sec-util', sector: 'Utilities', change: -0.31 },
];

const initialKPIs = [
  {
    id: 'kpi-active-signals',
    label: 'Active Buy Signals',
    value: '12',
    sub: '+3 since yesterday',
    subPositive: true,
    iconColor: 'text-primary',
    iconBg: 'bg-primary/10',
    hero: true,
    extra: { buy: 12, hold: 8, sell: 4 },
    variant: 'positive',
  },
  {
    id: 'kpi-model-agreement',
    label: 'Model Agreement Rate',
    value: '74.2%',
    sub: 'All 3 models aligned',
    subPositive: true,
    iconColor: 'text-lstm',
    iconBg: 'bg-lstm-subtle',
    variant: 'neutral',
  },
  {
    id: 'kpi-avg-confidence',
    label: 'Avg Signal Confidence',
    value: '81.6%',
    sub: '↑ 2.4pp vs last week',
    subPositive: true,
    iconColor: 'text-positive',
    iconBg: 'bg-positive-subtle',
    variant: 'positive',
  },
  {
    id: 'kpi-mape',
    label: 'Portfolio MAPE',
    value: '1.83%',
    sub: '↓ 0.12pp improvement',
    subPositive: true,
    iconColor: 'text-gru',
    iconBg: 'bg-gru-subtle',
    variant: 'neutral',
  },
  {
    id: 'kpi-directional',
    label: 'Directional Accuracy',
    value: '78.4%',
    sub: 'Last 30 trading days',
    subPositive: true,
    iconColor: 'text-transformer',
    iconBg: 'bg-transformer-subtle',
    variant: 'neutral',
  },
  {
    id: 'kpi-retrain-alert',
    label: 'Models Needing Retrain',
    value: '1',
    sub: 'Transformer MAPE > 3%',
    subPositive: false,
    iconColor: 'text-warning',
    iconBg: 'bg-warning-subtle',
    variant: 'warning',
  },
];

export function useLiveMarketData() {
  const [watchlist, setWatchlist] = useState<WatchlistRow[]>(initialWatchlist);
  const [indexData, setIndexData] = useState(initialIndexData);
  const [metrics, setMetrics] = useState(initialMetrics);
  const [signals, setSignals] = useState(initialSignals);
  const [sectorData, setSectorData] = useState(initialSectorData);
  const [kpis, setKpis] = useState(initialKPIs);

  useEffect(() => {
    // Run an interval to fluctuate data slightly
    const interval = setInterval(() => {
      // 1. Update Watchlist Data
      setWatchlist((prev) => 
        prev.map((row) => {
          // 30% chance to update price slightly
          if (Math.random() > 0.7) {
            const changeAmt = (Math.random() - 0.5) * 0.5; // -0.25 to 0.25
            const newPrice = row.price + changeAmt;
            const newChange = row.change + changeAmt;
            const newChangePct = (newChange / (row.price - row.change)) * 100;
            return {
              ...row,
              price: newPrice,
              change: newChange,
              changePct: newChangePct,
            };
          }
          return row;
        })
      );

      // 2. Update Index Data
      setIndexData((prev) => {
        const last = prev[prev.length - 1];
        if (Math.random() > 0.5) {
          const newSpx = last.spx + (Math.random() - 0.5) * 5;
          const newPred = last.pred + (Math.random() - 0.5) * 5;
          const newArr = [...prev];
          newArr[newArr.length - 1] = {
            ...last,
            spx: newSpx,
            pred: newPred,
          };
          return newArr;
        }
        return prev;
      });

      // 3. Update Metrics (SPX specifically)
      setMetrics((prev) => {
        if (Math.random() > 0.5) {
          const spxMetric = prev[0];
          const val = parseFloat(spxMetric.value.replace(',', '')) + (Math.random() - 0.5) * 2;
          const change = parseFloat(spxMetric.change) + (Math.random() - 0.5);
          
          const newArr = [...prev];
          newArr[0] = {
            ...spxMetric,
            value: val.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
            change: change > 0 ? `+${change.toFixed(1)}` : change.toFixed(1),
            positive: change > 0
          };
          return newArr;
        }
        return prev;
      });

      // 4. Update Sector Data
      setSectorData((prev) => 
        prev.map((sector) => {
          if (Math.random() > 0.7) {
            const newChange = sector.change + (Math.random() - 0.5) * 0.1;
            return { ...sector, change: newChange };
          }
          return sector;
        })
      );

      // 5. Occasionally push a new signal (5% chance every interval)
      if (Math.random() > 0.95) {
        setSignals((prev) => {
          const tick = prev[Math.floor(Math.random() * prev.length)].ticker;
          const types: SignalType[] = ['BUY', 'SELL', 'HOLD'];
          const models: ModelType[] = ['LSTM', 'GRU', 'Transformer'];
          const newSig = {
            id: `sig-${Date.now()}`,
            ticker: tick,
            signal: types[Math.floor(Math.random() * types.length)],
            confidence: Math.floor(Math.random() * 30 + 70),
            model: models[Math.floor(Math.random() * models.length)],
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
            note: 'Live model re-evaluation triggered'
          };
          return [newSig, ...prev.slice(0, 7)];
        });
      }
    }, 2000); // every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return {
    watchlist,
    indexData,
    metrics,
    signals,
    sectorData,
    kpis
  };
}
