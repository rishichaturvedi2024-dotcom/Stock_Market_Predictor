import { type SignalType } from './types';
import { cn } from '@/lib/utils';

export function SignalBadge({ signal, className }: { signal: SignalType; className?: string }) {
  return (
    <span
      className={cn(
        'px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider',
        {
          'bg-positive/20 text-positive': signal === 'BUY',
          'bg-warning/20 text-warning': signal === 'HOLD',
          'bg-negative/20 text-negative': signal === 'SELL',
        },
        className
      )}
    >
      {signal}
    </span>
  );
}
