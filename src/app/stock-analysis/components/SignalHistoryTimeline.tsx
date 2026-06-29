import { useMemo } from 'react';
import { SignalBadge } from '@/components/ui/SignalBadge';
import { ModelBadge } from '@/components/ui/ModelBadge';

export function SignalHistoryTimeline({ ticker }: { ticker: string }) {
  const history = useMemo(() => {
    const basePrice = 150 + Math.random() * 100;
    return [
      { id: 1, date: 'Today, 10:30 AM', signal: 'BUY' as any, model: 'LSTM' as any, price: basePrice + (Math.random() - 0.5) * 5, note: 'Breakout above resistance.' },
      { id: 2, date: 'Yesterday, 2:15 PM', signal: 'HOLD' as any, model: 'GRU' as any, price: basePrice + (Math.random() - 0.5) * 5, note: 'Consolidation phase detected.' },
      { id: 3, date: 'Oct 24, 9:45 AM', signal: 'SELL' as any, model: 'Transformer' as any, price: basePrice + (Math.random() - 0.5) * 5, note: 'Overbought territory, momentum fading.' },
      { id: 4, date: 'Oct 20, 11:00 AM', signal: 'BUY' as any, model: 'LSTM' as any, price: basePrice + (Math.random() - 0.5) * 5, note: 'Strong support bounce.' },
    ];
  }, [ticker]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <h3 className="font-bold text-slate-100 mb-6">Recent Signal History</h3>
      
      <div className="relative border-l border-slate-800 ml-3 space-y-8">
        {history.map((item, i) => (
          <div key={item.id} className="relative pl-6">
            {/* Timeline Dot */}
            <div className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-slate-900 ${
              item.signal === 'BUY' ? 'bg-positive' : item.signal === 'SELL' ? 'bg-negative' : 'bg-warning'
            }`} />
            
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">{item.date}</span>
                <span className="font-mono font-bold text-slate-300">${item.price.toFixed(2)}</span>
              </div>
              
              <div className="flex items-center gap-2 mt-1">
                <SignalBadge signal={item.signal} />
                <span className="text-slate-500 text-xs">by</span>
                <ModelBadge model={item.model} />
              </div>
              
              <p className="text-sm text-slate-400 mt-1">{item.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
