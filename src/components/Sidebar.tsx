'use client';

import { useState } from 'react';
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

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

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
        "relative z-50 flex flex-col h-full bg-slate-900 border-r border-slate-800 transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 bg-slate-800 border border-slate-700 rounded-full p-1 text-slate-400 hover:text-white z-10"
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
              <span className="text-[10px] text-slate-400 uppercase tracking-widest">AI Trading</span>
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
        {!collapsed && <span>LIVE MARKET · NYSE OPEN</span>}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin flex flex-col gap-1 px-2">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.name} 
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors overflow-hidden whitespace-nowrap",
                isActive 
                  ? "bg-primary/10 text-primary border-l-2 border-primary" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200 border-l-2 border-transparent"
              )}
            >
              <link.icon className="shrink-0 w-5 h-5" />
              {!collapsed && <span className="font-medium text-sm">{link.name}</span>}
            </Link>
          );
        })}

        {!collapsed && (
          <div className="mt-6 px-3">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">System Status</h3>
            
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
                  <span className="text-positive text-[10px] bg-positive/10 px-1.5 py-0.5 rounded">LIVE</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">GRU</span>
                  <span className="text-positive text-[10px] bg-positive/10 px-1.5 py-0.5 rounded">LIVE</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Trans.</span>
                  <span className="text-warning text-[10px] bg-warning/10 px-1.5 py-0.5 rounded animate-pulse">RETRAIN</span>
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
              <span className="bg-primary text-primary-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {link.badge}
              </span>
            )}
          </Link>
        ))}
      </div>

      {/* User Avatar */}
      <div className="p-4 border-t border-slate-800 flex items-center gap-3 overflow-hidden whitespace-nowrap bg-slate-900/50">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shrink-0">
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
