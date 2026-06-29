import { useMemo } from 'react';
import { ModelBadge } from '@/components/ui/ModelBadge';
import { type SignalType, type ModelType } from '@/components/ui/types';

export function PredictionComparisonTable() {
  const models = useMemo(() => {
    const basePrice = 150 + Math.random() * 100;
    return [
      { name: 'LSTM' as ModelType, price: basePrice + (Math.random() - 0.5) * 5, error: 0.8, direction: 'BUY' as SignalType, conf: Math.floor(70 + Math.random() * 20) },
      { name: 'GRU' as ModelType, price: basePrice + (Math.random() - 0.5) * 5, error: 1.2, direction: 'BUY' as SignalType, conf: Math.floor(65 + Math.random() * 20) },
      { name: 'Transformer' as ModelType, price: basePrice + (Math.random() - 0.5) * 5, error: 2.1, direction: (Math.random() > 0.5 ? 'HOLD' : 'SELL') as SignalType, conf: Math.floor(60 + Math.random() * 20) },
    ];
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden h-full">
      <div className="px-6 py-4 border-b border-slate-800">
        <h3 className="font-bold text-slate-100">Model Predictions</h3>
      </div>
      <div className="p-4">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-400 bg-slate-950/50 uppercase">
            <tr>
              <th className="px-4 py-2 rounded-l-lg">Model</th>
              <th className="px-4 py-2 text-right">Predicted Price</th>
              <th className="px-4 py-2 text-right">Direction</th>
              <th className="px-4 py-2 text-right rounded-r-lg">Conf.</th>
            </tr>
          </thead>
          <tbody>
            {models.map(m => (
              <tr key={m.name} className="border-b border-slate-800/50 last:border-0">
                <td className="px-4 py-3"><ModelBadge model={m.name} /></td>
                <td className="px-4 py-3 font-mono text-right text-slate-200">${m.price.toFixed(2)}</td>
                <td className="px-4 py-3 text-right">
                  <span className={`font-bold ${m.direction === 'BUY' ? 'text-positive' : m.direction === 'SELL' ? 'text-negative' : 'text-warning'}`}>
                    {m.direction}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-right text-slate-400">{m.conf}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
