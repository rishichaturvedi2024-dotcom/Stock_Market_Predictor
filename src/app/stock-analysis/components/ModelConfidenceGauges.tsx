'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { ModelBadge } from '@/components/ui/ModelBadge';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

const RadialConfidenceChart = dynamic(
  () => import('./RadialConfidenceChart').then((mod) => mod.RadialConfidenceChart),
  { ssr: false, loading: () => <LoadingSkeleton className="w-24 h-24 rounded-full" /> }
);

export function ModelConfidenceGauges() {
  const models = useMemo(() => {
    return [
      { name: 'LSTM', value: Math.floor(70 + Math.random() * 25), color: 'var(--lstm-color)' },
      { name: 'GRU', value: Math.floor(65 + Math.random() * 25), color: 'var(--gru-color)' },
      { name: 'Transformer', value: Math.floor(60 + Math.random() * 30), color: 'var(--transformer-color)' },
    ] as const;
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-full flex flex-col justify-center">
      <h3 className="font-bold text-slate-100 mb-6 text-center">Confidence by Model</h3>
      <div className="flex justify-around items-center gap-4">
        {models.map(m => (
          <div key={m.name} className="flex flex-col items-center gap-3">
            <RadialConfidenceChart value={m.value} color={m.color} />
            <ModelBadge model={m.name} />
          </div>
        ))}
      </div>
    </div>
  );
}
