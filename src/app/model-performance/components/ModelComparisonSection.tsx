'use client';

import dynamic from 'next/dynamic';
import { BarChart3 } from 'lucide-react';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

const ModelComparisonChart = dynamic(
  () => import('./ModelComparisonChart').then((mod) => mod.ModelComparisonChart),
  { ssr: false, loading: () => <LoadingSkeleton className="w-full h-[300px]" /> }
);

export function ModelComparisonSection() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-6">
        <BarChart3 className="text-slate-400" size={20} />
        <h3 className="font-bold text-slate-100">Performance by Sector</h3>
      </div>
      <div className="flex-1">
        <ModelComparisonChart />
      </div>
    </div>
  );
}
