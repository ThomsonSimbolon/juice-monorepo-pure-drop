import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 rounded-3xl bg-[#E1F2D7] text-[#306C00] flex items-center justify-center mb-6 shadow-botanical-sm">
        <Sparkles size={32} />
      </div>
      <h1 className="text-4xl font-extrabold text-[#131B2E] tracking-tight">404 - Page Not Found</h1>
      <p className="text-sm text-[#64748B] max-w-md mt-2 mb-8">
        The botanical blend or route you are looking for does not exist or has been refreshed.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] text-white text-xs font-bold shadow-botanical-md transition-all"
      >
        <ArrowLeft size={16} />
        <span>Return to Storefront</span>
      </Link>
    </div>
  );
}
