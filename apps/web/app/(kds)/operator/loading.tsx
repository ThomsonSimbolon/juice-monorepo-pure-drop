import React from 'react';

export default function KDSLoadingSkeleton() {
  return (
    <div className="flex-1 flex flex-col h-screen bg-[#070B14] text-slate-200 animate-pulse overflow-hidden">
      {/* Header Skeleton */}
      <div className="h-16 px-6 bg-[#0B1120] border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-slate-800" />
          <div className="space-y-1.5">
            <div className="h-4 w-48 bg-slate-800 rounded" />
            <div className="h-3 w-64 bg-slate-800/60 rounded" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-28 bg-slate-800 rounded-xl" />
          <div className="h-9 w-32 bg-slate-800 rounded-xl" />
        </div>
      </div>

      {/* 3 Columns KDS Kanban Skeleton */}
      <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">
        {[
          { title: 'NEW ORDERS', color: 'border-emerald-900/40 bg-emerald-950/20' },
          { title: 'BLENDING & CRAFTING', color: 'border-amber-900/40 bg-amber-950/20' },
          { title: 'READY FOR DISPATCH', color: 'border-blue-900/40 bg-blue-950/20' }
        ].map((col, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border ${col.color} p-4 flex flex-col h-full space-y-4`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="h-4 w-32 bg-slate-800 rounded" />
              <div className="h-6 w-8 bg-slate-800 rounded-full" />
            </div>

            <div className="space-y-3 flex-1 overflow-hidden">
              {[1, 2, 3].map((card) => (
                <div
                  key={card}
                  className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3"
                >
                  <div className="flex justify-between">
                    <div className="h-4 w-20 bg-slate-800 rounded" />
                    <div className="h-4 w-16 bg-slate-800 rounded" />
                  </div>
                  <div className="h-10 bg-slate-800/60 rounded-lg" />
                  <div className="h-9 bg-slate-800 rounded-xl" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
