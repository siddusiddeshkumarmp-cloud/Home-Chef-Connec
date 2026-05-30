import React from 'react';
import BottomNav from './BottomNav';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex flex-col min-h-[100dvh] w-full relative pb-16">
      <main className="flex-1 w-full relative">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
