import React from 'react';

export default function ShopLoadingSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse space-y-8">
      {/* Hero Banner Skeleton */}
      <div className="w-full h-72 sm:h-96 rounded-3xl bg-slate-200/70 border border-slate-200 flex flex-col justify-center p-8 sm:p-12 space-y-4">
        <div className="h-4 w-32 bg-slate-300 rounded-full" />
        <div className="h-10 w-3/4 sm:w-1/2 bg-slate-300 rounded-2xl" />
        <div className="h-4 w-2/3 sm:w-1/3 bg-slate-300/80 rounded-full" />
        <div className="h-12 w-44 bg-slate-300 rounded-full mt-4" />
      </div>

      {/* Filter Tabs Skeleton */}
      <div className="flex items-center gap-3 overflow-hidden">
        <div className="h-10 w-28 bg-slate-200 rounded-full" />
        <div className="h-10 w-36 bg-slate-200 rounded-full" />
        <div className="h-10 w-32 bg-slate-200 rounded-full" />
        <div className="h-10 w-28 bg-slate-200 rounded-full" />
      </div>

      {/* Product Cards Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4"
          >
            <div className="w-full h-52 bg-slate-200 rounded-2xl" />
            <div className="h-5 w-3/4 bg-slate-200 rounded-lg" />
            <div className="h-3 w-1/2 bg-slate-200 rounded" />
            <div className="flex justify-between items-center pt-2">
              <div className="h-6 w-20 bg-slate-200 rounded-md" />
              <div className="h-10 w-28 bg-slate-200 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
