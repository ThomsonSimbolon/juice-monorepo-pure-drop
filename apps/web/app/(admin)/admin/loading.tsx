import React from 'react';

export default function AdminLoadingSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* 4 KPI Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white border border-[#E2E8DC] shadow-sm flex flex-col justify-between h-36 space-y-4"
          >
            <div className="flex justify-between items-center">
              <div className="h-3 w-24 bg-slate-200 rounded" />
              <div className="w-10 h-10 rounded-xl bg-slate-200" />
            </div>
            <div>
              <div className="h-7 w-32 bg-slate-200 rounded-lg mb-2" />
              <div className="h-3 w-28 bg-slate-200 rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Visual Analytics Chart Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-[#E2E8DC] shadow-sm space-y-4">
          <div className="h-5 w-44 bg-slate-200 rounded" />
          <div className="h-3 w-64 bg-slate-200 rounded" />
          <div className="h-56 bg-slate-100 rounded-2xl flex items-end justify-between p-6 gap-2">
            {[35, 60, 80, 50, 70, 95, 75, 40, 60, 45].map((h, idx) => (
              <div
                key={idx}
                className="w-full bg-slate-200 rounded-t-lg"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-[#E2E8DC] shadow-sm space-y-4">
          <div className="h-5 w-36 bg-slate-200 rounded" />
          <div className="h-3 w-48 bg-slate-200 rounded mb-4" />
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between">
                <div className="h-4 w-32 bg-slate-200 rounded" />
                <div className="h-4 w-12 bg-slate-200 rounded" />
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Table Skeleton */}
      <div className="bg-white rounded-3xl border border-[#E2E8DC] p-6 space-y-4 shadow-sm">
        <div className="h-6 w-48 bg-slate-200 rounded" />
        <div className="space-y-3 pt-2">
          {[1, 2, 3, 4, 5].map((r) => (
            <div key={r} className="h-12 w-full bg-slate-100 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
