import { Sidebar } from './Sidebar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
      <Sidebar />
      <main className="flex-1 min-w-0 h-full overflow-y-auto scrollbar-thin relative bg-slate-950/50">
        <p role="note" className="px-6 py-2 text-sm bg-amber-300 text-slate-950">
          Interface demo. Every price, prediction and accuracy figure is randomly generated. There is no model and no market
          data behind this page.
        </p>
        {children}
      </main>
    </div>
  );
}
