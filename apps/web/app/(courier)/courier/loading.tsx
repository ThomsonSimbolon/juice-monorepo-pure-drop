import React from 'react';

export default function CourierLoadingSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse space-y-8">
      {/* Header Skeleton */}
      <div className="flex items-center gap-3.5 pb-6 border-b border-slate-200">
        <div className="w-12 h-12 rounded-2xl bg-slate-200 shrink-0" />
        <div className="space-y-2">
          <div className="h-6 w-48 bg-slate-200 rounded-lg" />
          <div className="h-3 w-64 bg-slate-200/70 rounded" />
        </div>
      </div>

      {/* Toolbar Skeleton */}
      <div className="h-14 bg-white rounded-2xl border border-slate-200 flex items-center justify-between p-4">
        <div className="h-4 w-40 bg-slate-200 rounded" />
        <div className="h-8 w-28 bg-slate-200 rounded-xl" />
      </div>

      {/* Delivery Cards Skeleton */}
      <div className="space-y-4">
        <div className="h-5 w-44 bg-slate-200 rounded" />
        {[1, 2].map((i) => (
          <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div className="h-6 w-24 bg-slate-200 rounded" />
              <div className="h-6 w-28 bg-slate-200 rounded-full" />
            </div>
            <div className="h-16 bg-slate-100 rounded-2xl" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="h-10 bg-slate-100 rounded-xl" />
              <div className="h-10 bg-slate-100 rounded-xl" />
              <div className="h-10 bg-slate-200 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
