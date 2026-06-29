import { Calendar, Download, Settings2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ModelPerformanceHeader() {
  return (
    <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Model Analytics & Performance</h1>
        <p className="text-sm text-slate-400 mt-1">Deep learning architecture evaluation</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300">
          <Calendar size={16} className="text-slate-500" />
          <span>Last 30 Days</span>
        </div>
        
        <button className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors">
          <Settings2 size={16} />
        </button>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm transition-colors border border-slate-700">
          <Download size={16} />
          Export Report
        </button>
      </div>
    </div>
  );
}
