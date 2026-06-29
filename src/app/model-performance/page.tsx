import { ModelPerformanceHeader } from './components/ModelPerformanceHeader';
import { ModelCardGrid } from './components/ModelCardGrid';
import { AccuracyTrendSection } from './components/AccuracyTrendSection';
import { ModelComparisonSection } from './components/ModelComparisonSection';
import { TickerPerformanceTable } from './components/TickerPerformanceTable';

export default function ModelPerformancePage() {
  return (
    <div className="min-h-full pb-8">
      <ModelPerformanceHeader />
      <ModelCardGrid />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        <AccuracyTrendSection />
        <ModelComparisonSection />
      </div>
      
      <TickerPerformanceTable />
    </div>
  );
}
