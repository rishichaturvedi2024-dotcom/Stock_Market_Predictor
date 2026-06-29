import { Sidebar } from './Sidebar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
      <Sidebar />
      <main className="flex-1 h-full overflow-y-auto scrollbar-thin relative bg-slate-950/50">
        {children}
      </main>
    </div>
  );
}
