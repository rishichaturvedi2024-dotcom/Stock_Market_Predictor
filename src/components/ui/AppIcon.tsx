import { LucideIcon } from 'lucide-react';

export function AppIcon({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return <Icon className={className} />;
}
