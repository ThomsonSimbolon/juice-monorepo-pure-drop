import React from 'react';

export const metadata = {
  title: 'Kitchen Display System (KDS) | PureDrop Barista Portal',
  description: 'High-contrast, tablet-optimized real-time kitchen display system for PureDrop juice baristas.'
};

export default function KDSLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen w-full overflow-hidden bg-[#0F172A] text-slate-100 flex flex-col font-sans selection:bg-[#5EAA2B] selection:text-white">
      {children}
    </div>
  );
}
