'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ChartSkeleton } from '@/components/ui/LoadingSkeleton';

const SectorBarChart = dynamic(() => import('./SectorBarChart'), {
  ssr: false,
  loading: () => <ChartSkeleton height={160} />,
});

interface SectorPerformanceProps {
  sectorData: { id: string; sector: string; change: number }[];
}

export default function SectorPerformance({ sectorData }: SectorPerformanceProps) {
  return (
    <div className="bg-card border border-border rounded-xl card-glow">
      <div className="px-4 py-3 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground">Sector Performance</h2>
        <p className="text-2xs text-muted-foreground mt-0.5">Today vs. prior close</p>
      </div>
      <div className="p-4">
        <SectorBarChart data={sectorData} />
      </div>
    </div>
  );
}
