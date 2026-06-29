import React from 'react';
import {
  Zap, Brain, Target, TrendingUp, AlertTriangle, BarChart2
} from 'lucide-react';

interface KPIBentoGridProps {
  kpiData: any[];
}

export default function KPIBentoGrid({ kpiData }: KPIBentoGridProps) {
  return (
    <div className="mt-5 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {kpiData?.map((kpi, index) => {
        let Icon = kpi?.icon;
        if (!Icon) {
          if (kpi?.id === 'kpi-active-signals') Icon = Zap;
          else if (kpi?.id === 'kpi-model-agreement') Icon = Brain;
          else if (kpi?.id === 'kpi-avg-confidence') Icon = Target;
          else if (kpi?.id === 'kpi-mape') Icon = BarChart2;
          else if (kpi?.id === 'kpi-directional') Icon = TrendingUp;
          else if (kpi?.id === 'kpi-retrain-alert') Icon = AlertTriangle;
        }
        const isHero = kpi?.hero;
        const isWarning = kpi?.variant === 'warning';

        return (
          <div
            key={kpi?.id}
            className={`
              relative rounded-xl p-5 border transition-all duration-200 hover:scale-[1.01]
              ${isHero ? 'col-span-2 row-span-1' : ''}
              ${isWarning
                ? 'bg-card card-glow-warning border-warning/20' :'bg-card card-glow border-border'
              }
            `}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider leading-tight">
                {kpi?.label}
              </p>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${kpi?.iconBg}`}>
                <Icon size={16} className={kpi?.iconColor} />
              </div>
            </div>
            {/* Value */}
            <div className={`font-mono font-bold text-foreground tabular-nums mb-1 ${isHero ? 'text-4xl' : 'text-2xl'}`}>
              {kpi?.value}
            </div>
            {/* Hero extra: signal distribution */}
            {isHero && kpi?.extra && (
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono text-signal-buy">▲ {kpi?.extra?.buy} Buy</span>
                <span className="text-xs font-mono text-signal-hold">― {kpi?.extra?.hold} Hold</span>
                <span className="text-xs font-mono text-signal-sell">▼ {kpi?.extra?.sell} Sell</span>
              </div>
            )}
            {/* Sub text */}
            <p className={`text-xs font-medium ${kpi?.subPositive ? 'text-positive' : 'text-warning'}`}>
              {kpi?.sub}
            </p>
            {/* Warning pulse */}
            {isWarning && (
              <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-warning animate-pulse" />
            )}
          </div>
        );
      })}
    </div>
  );
}
