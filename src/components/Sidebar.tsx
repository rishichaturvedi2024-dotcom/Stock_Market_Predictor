'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  LineChart, 
  Cpu, 
  Bell, 
  Settings, 
  HelpCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { AppLogo } from './ui/AppLogo';
import { cn } from '@/lib/utils';

function onResize(callback: () => void) {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
}

export function Sidebar() {
  const pathname = usePathname();

  // On a phone the open sidebar would cover the page, so it starts with the icons only.
  const isPhone = useSyncExternalStore(onResize, () => window.innerWidth < 768, () => false);
  const [userChoice, setUserChoice] = useState<boolean | null>(null);
  const collapsed = userChoice ?? isPhone;

  const navLinks = [
    { name: 'Market Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Stock Analysis', href: '/stock-analysis', icon: LineChart },
    { name: 'Model Performance', href: '/model-performance', icon: Cpu },
  ];

  const bottomLinks = [
    { name: 'Alerts', href: '#', icon: Bell, badge: 5 },
    { name: 'Settings', href: '#', icon: Settings },
    { name: 'Help', href: '#', icon: HelpCircle },
  ];

  return (
    <aside 
      className={cn(
        "relative z-50 flex flex-col h-full shrink-0 bg-slate-900 border-r border-slate-800 transition-[width] duration-200",
        collapsed ? "w-16" : "w-64 max-md:fixed"
      )}
    >
      <button 
        onClick={() => setUserChoice(!collapsed)}
        aria-label={collapsed ? 'Open sidebar' : 'Collapse sidebar'}
        aria-expanded={!collapsed}
        className="absolute -right-3 top-5 bg-slate-800 border border-slate-700 rounded-full p-1.5 text-slate-400 hover:text-white z-10"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Header */}
      <div className="h-16 flex items-center px-4 border-b border-slate-800">
        <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
          <AppLogo className="text-primary shrink-0 w-8 h-8" />
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-slate-100">StockMind</span>
              <span className="text-xs text-slate-400">AI Trading</span>
            </div>
          )}
        </div>
      </div>

      {/* Status Strip */}
      <div className={cn(
        "bg-slate-800/50 py-2 flex items-center justify-center gap-2 border-b border-slate-800/50 overflow-hidden whitespace-nowrap text-xs font-mono text-slate-300",
        collapsed ? "px-0" : "px-4"
      )}>
        <span className="live-dot shrink-0" />
        {!collapsed && <span>SIMULATED DATA</span>}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin flex flex-col gap-1 px-2">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.name} 
              href={link.href}
              aria-label={link.name}
              aria-current={isActive ? 'page' : undefined}
              title={collapsed ? link.name : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors overflow-hidden whitespace-nowrap",
                isActive 
                  ? "bg-primary/15 text-slate-100" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              )}
            >
              <link.icon className="shrink-0 w-5 h-5" />
              {!collapsed && <span className="font-medium text-sm">{link.name}</span>}
            </Link>
          );
        })}

        {!collapsed && (
          <div className="mt-6 px-3">
            <h3 className="text-xs font-bold text-slate-400 mb-3">System Status</h3>
            
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Signals</span>
                <div className="flex gap-1.5 font-mono">
                  <span className="text-positive">12B</span>
                  <span className="text-warning">8H</span>
                  <span className="text-negative">4S</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">LSTM</span>
                  <span className="text-positive text-xs bg-positive/10 px-1.5 py-0.5 rounded">DEMO</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">GRU</span>
                  <span className="text-positive text-xs bg-positive/10 px-1.5 py-0.5 rounded">DEMO</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Trans.</span>
                  <span className="text-warning text-xs bg-warning/10 px-1.5 py-0.5 rounded">RETRAIN</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Links */}
      <div className="p-2 border-t border-slate-800">
        {bottomLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href}
            aria-label={link.name}
            className={cn(
              "flex items-center justify-between px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors overflow-hidden whitespace-nowrap",
              collapsed ? "justify-center" : ""
            )}
            title={collapsed ? link.name : undefined}
          >
            <div className="flex items-center gap-3">
              <link.icon className="shrink-0 w-5 h-5" />
              {!collapsed && <span className="text-sm font-medium">{link.name}</span>}
            </div>
            {!collapsed && link.badge && (
              <span className="bg-primary text-primary-foreground text-xs font-bold px-1.5 py-0.5 rounded-full">
                {link.badge}
              </span>
            )}
          </Link>
        ))}
      </div>

      {/* User Avatar */}
      <div className="p-4 border-t border-slate-800 flex items-center gap-3 overflow-hidden whitespace-nowrap bg-slate-900/50">
        <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold text-xs shrink-0">
          AK
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-200">Arjun Kapoor</span>
            <span className="text-xs text-primary">Pro Plan</span>
          </div>
        )}
      </div>
    </aside>
  );
}
