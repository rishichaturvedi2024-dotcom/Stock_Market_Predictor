import { Target, Activity, TrendingUp, AlertCircle, Calendar } from 'lucide-react';
import { SignalBadge } from '@/components/ui/SignalBadge';

export function StockKPICards({ stock }: { stock: any }) {
  const price = stock.price || 185.40;
  
  return (
    <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
      <div className="col-span-2 lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 card-glow">
        <h3 className="text-slate-400 text-sm font-medium mb-3">Consensus Signal</h3>
        <div className="flex items-end justify-between">
          <SignalBadge signal={stock.signal || "BUY"} className="text-sm px-3 py-1" />
          <div className="text-right">
            <p className="text-2xl font-bold font-mono text-slate-100">{stock.confidence || 82}%</p>
            <p className="text-xs text-slate-500">Confidence</p>
          </div>
        </div>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 card-glow">
        <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-1.5">
          <Activity size={14} /> RSI (14)
        </h3>
        <p className="text-2xl font-bold font-mono text-slate-100">{stock.rsi ? stock.rsi.toFixed(1) : 42.5}</p>
        <p className={`text-xs mt-1 ${stock.rsi && stock.rsi > 70 ? 'text-negative' : stock.rsi && stock.rsi < 30 ? 'text-positive' : 'text-slate-400'}`}>
          {stock.rsi && stock.rsi > 70 ? 'Overbought' : stock.rsi && stock.rsi < 30 ? 'Oversold' : 'Neutral'}
        </p>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 card-glow">
        <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-1.5">
          <TrendingUp size={14} /> MACD
        </h3>
        <p className="text-2xl font-bold font-mono text-slate-100">{stock.macd === 'Bullish' ? '1.24' : stock.macd === 'Bearish' ? '-0.85' : '0.12'}</p>
        <p className={`text-xs mt-1 ${stock.macd === 'Bullish' ? 'text-positive' : stock.macd === 'Bearish' ? 'text-negative' : 'text-slate-400'}`}>
          {stock.macd || 'Bullish Cross'}
        </p>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 card-glow">
        <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-1.5">
          <Target size={14} /> Next-Day Tgt
        </h3>
        <p className="text-2xl font-bold font-mono text-slate-100">${stock.target ? stock.target.toFixed(2) : (price * 1.015).toFixed(2)}</p>
        <p className={`text-xs mt-1 ${stock.target && stock.target > price ? 'text-positive' : 'text-negative'}`}>
          {stock.target ? (stock.target > price ? '+' : '') + (((stock.target - price) / price) * 100).toFixed(1) : '+1.5'}%
        </p>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 card-glow">
        <h3 className="text-slate-400 text-sm font-medium mb-2 flex items-center gap-1.5">
          <Calendar size={14} /> Next-Week Tgt
        </h3>
        <p className="text-2xl font-bold font-mono text-slate-100">${stock.target ? (stock.target * 1.03).toFixed(2) : (price * 1.042).toFixed(2)}</p>
        <p className={`text-xs mt-1 ${stock.target && stock.target > price ? 'text-positive' : 'text-negative'}`}>
          {stock.target ? (stock.target > price ? '+' : '') + (((stock.target * 1.03 - price) / price) * 100).toFixed(1) : '+4.2'}%
        </p>
      </div>
    </div>
  );
}
