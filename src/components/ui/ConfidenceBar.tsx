import { cn } from '@/lib/utils';

export function ConfidenceBar({ confidence, className }: { confidence: number; className?: string }) {
  return (
    <div className={cn("w-full h-1.5 bg-slate-700 rounded-full overflow-hidden", className)}>
      <div 
        className="h-full bg-primary transition-all duration-500 ease-out" 
        style={{ width: `${Math.max(0, Math.min(100, confidence))}%` }} 
      />
    </div>
  );
}
