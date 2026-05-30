import React from 'react';
import BottomNav from './BottomNav';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex flex-col min-h-[100dvh] w-full relative pb-16">
      {/* Prototype demo banner */}
      <div className="w-full bg-zinc-900 border-b border-zinc-700 px-4 py-1.5 flex items-center justify-center gap-2 z-50">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        <span className="text-[11px] font-semibold text-zinc-400 tracking-wide uppercase">
          Prototype Demo — Investor Preview
        </span>
      </div>
      <main className="flex-1 w-full relative">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
