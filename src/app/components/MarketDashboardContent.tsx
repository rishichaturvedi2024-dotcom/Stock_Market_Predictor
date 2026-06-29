'use client';

import React from 'react';
import KPIBentoGrid from './KPIBentoGrid';
import WatchlistTable from './WatchlistTable';
import SignalFeed from './SignalFeed';
import IndexChartSection from './IndexChartSection';
import SectorPerformance from './SectorPerformance';
import DashboardHeader from './DashboardHeader';
import { useLiveMarketData } from '@/hooks/useLiveMarketData';

export default function MarketDashboardContent() {
  const { watchlist, indexData, metrics, signals, sectorData, kpis } = useLiveMarketData();

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="px-6 lg:px-8 xl:px-10 2xl:px-12 pb-8 max-w-screen-2xl mx-auto">
        {/* KPI Bento Grid */}
        <KPIBentoGrid kpiData={kpis} />

        {/* Main content: chart + signal feed */}
        <div className="mt-6 grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          <div className="xl:col-span-2 2xl:col-span-3 flex flex-col gap-5">
            <IndexChartSection indexData={indexData} metrics={metrics} />
            <WatchlistTable watchlistData={watchlist} />
          </div>
          <div className="xl:col-span-1 flex flex-col gap-5">
            <SignalFeed signals={signals} />
            <SectorPerformance sectorData={sectorData} />
          </div>
        </div>
      </div>
    </div>
  );
}
