import { cn } from '@/lib/utils';

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse bg-slate-800 rounded-md", className)} />
  );
}

export function ChartSkeleton({ height }: { height: number }) {
  return (
    <div 
      className="animate-pulse bg-slate-800 rounded-md w-full" 
      style={{ height: `${height}px` }} 
    />
  );
}
