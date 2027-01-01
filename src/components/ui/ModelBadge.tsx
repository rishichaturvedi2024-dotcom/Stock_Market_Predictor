import { cn } from '@/lib/utils';
import { type ModelType } from './types';

export function ModelBadge({ model, className }: { model: ModelType; className?: string }) {
  return (
    <span
      className={cn(
        'px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider text-slate-950',
        {
          'bg-[var(--lstm-color)]': model === 'LSTM',
          'bg-[var(--gru-color)]': model === 'GRU',
          'bg-[var(--transformer-color)]': model === 'Transformer',
        },
        className
      )}
    >
      {model}
    </span>
  );
}
