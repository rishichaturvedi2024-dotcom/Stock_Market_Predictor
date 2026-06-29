'use client';

import dynamic from 'next/dynamic';
import { LineChartIcon } from 'lucide-react';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

const AccuracyTrendChart = dynamic(
  () => import('./AccuracyTrendChart').then((mod) => mod.default as any),
  { ssr: false, loading: () => <LoadingSkeleton className="w-full h-[300px]" /> }
);

export function AccuracyTrendSection() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <LineChartIcon className="text-slate-400" size={20} />
        <h3 className="font-bold text-slate-100">Directional Accuracy Trend</h3>
      </div>
      <AccuracyTrendChart />
    </div>
  );
}
