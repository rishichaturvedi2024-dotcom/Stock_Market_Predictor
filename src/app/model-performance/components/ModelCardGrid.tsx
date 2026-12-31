import { Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ModelBadge } from '@/components/ui/ModelBadge';

export function ModelCardGrid() {
  const models = [
    { name: 'LSTM', mape: 1.42, accuracy: 81.2, status: 'SAMPLE', desc: 'Long Short-Term Memory Network' },
    { name: 'GRU', mape: 1.65, accuracy: 78.5, status: 'SAMPLE', desc: 'Gated Recurrent Unit' },
    { name: 'Transformer', mape: 3.12, accuracy: 62.4, status: 'RETRAIN', desc: 'Self-Attention Network' },
  ] as const;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pt-6">
      {models.map(m => (
        <div key={m.name} className={`bg-slate-900 border rounded-xl p-6 ${m.status === 'RETRAIN' ? 'border-warning/50 card-glow' : 'border-slate-800'}`}>
          <div className="flex justify-between items-start mb-4">
            <div>
              <ModelBadge model={m.name} className="text-sm px-3 py-1" />
              <p className="text-xs text-slate-500 mt-2">{m.desc}</p>
            </div>
            {m.status === 'SAMPLE' ? (
              <span className="flex items-center gap-1.5 text-xs font-bold text-positive bg-positive/10 px-2 py-1 rounded">
                <CheckCircle2 size={14} /> SAMPLE
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-xs font-bold text-warning bg-warning/10 px-2 py-1 rounded animate-pulse">
                <AlertTriangle size={14} /> RETRAIN
              </span>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800">
              <p className="text-xs text-slate-400 mb-1">Overall MAPE</p>
              <p className={`text-xl font-bold font-mono ${m.mape > 3 ? 'text-negative' : 'text-slate-100'}`}>
                {m.mape}%
              </p>
            </div>
            <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800">
              <p className="text-xs text-slate-400 mb-1">Directional Acc.</p>
              <p className={`text-xl font-bold font-mono ${m.accuracy < 65 ? 'text-negative' : 'text-slate-100'}`}>
                {m.accuracy}%
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
