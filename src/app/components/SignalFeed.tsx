import React from 'react';
import { SignalBadge } from '@/components/ui/SignalBadge';
import { ModelBadge } from '@/components/ui/ModelBadge';
import { Zap } from 'lucide-react';
import type { SignalType, ModelType } from '@/components/ui/types';

interface SignalFeedProps {
  signals: {id: string, ticker: string, signal: SignalType, confidence: number, model: ModelType, time: string, note: string}[];
}

export default function SignalFeed({ signals }: SignalFeedProps) {
  return (
    <div className="bg-card border border-border rounded-xl card-glow flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Zap size={14} className="text-warning" />
          <h2 className="text-sm font-semibold text-foreground">Simulated signal feed</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="live-dot" />
          <span className="text-2xs font-mono text-positive">DEMO</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto max-h-80 scrollbar-thin">
        {signals.map((sig, index) => (
          <div
            key={sig.id}
            className="flex flex-col gap-1.5 px-4 py-3 border-b border-border/50 hover:bg-muted/20 transition-colors duration-100"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="ticker-tag text-foreground">{sig.ticker}</span>
                {/* Note: In the user's snippet, SignalBadge takes a 'size' prop but our SignalBadge doesn't currently support 'size' - keeping it as is assuming we will update it or it'll just ignore the prop */}
                <SignalBadge signal={sig.signal} />
              </div>
              <span className="text-2xs font-mono text-muted-foreground flex-shrink-0">{sig.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <ModelBadge model={sig.model} />
              <p className="text-2xs text-muted-foreground leading-tight truncate">{sig.note}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 py-2.5 border-t border-border">
        <button className="w-full text-xs text-muted-foreground hover:text-primary transition-colors duration-150 font-medium">
          View all signals →
        </button>
      </div>
    </div>
  );
}
