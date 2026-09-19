import React from 'react';

export const metadata = {
  title: 'Courier Delivery Portal | PureDrop Dispatch',
  description: 'Mobile PWA courier delivery, routing, and proof-of-delivery portal.'
};

export default function CourierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8FAF5] text-slate-900 flex flex-col font-sans selection:bg-[#5EAA2B] selection:text-white">
      {children}
    </div>
  );
}
