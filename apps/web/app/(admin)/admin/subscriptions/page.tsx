'use client';

import React, { useState, useEffect } from 'react';
import {
  Repeat,
  Calendar,
  Clock,
  CheckCircle2,
  PauseCircle,
  PlayCircle,
  XCircle,
  AlertCircle,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { formatCurrency } from '@juice/shared';

interface AdminSubscription {
  id: string;
  customerName: string;
  email: string;
  planType: 'weekly' | 'monthly';
  packTitle: string;
  priceRate: number;
  discountPercentage: number;
  status: 'active' | 'paused' | 'cancelled';
  renewalDay: string;
  nextBillingDate: string;
}

interface CronExecutionLog {
  id: string;
  jobName: string;
  executedAt: string;
  subscribersProcessed: number;
  totalBilled: number;
  status: 'success' | 'failed';
}

export default function AdminSubscriptionsManagement() {
  const [subscriptions, setSubscriptions] = useState<AdminSubscription[]>([]);

  const [cronLogs, setCronLogs] = useState<CronExecutionLog[]>([
    {
      id: 'cron_0918',
      jobName: 'cron:billing:recurring_smoothie_club',
      executedAt: '2026-09-18 04:00:00 UTC',
      subscribersProcessed: 88,
      totalBilled: 3168.00,
      status: 'success'
    },
    {
      id: 'cron_0911',
      jobName: 'cron:billing:recurring_smoothie_club',
      executedAt: '2026-09-11 04:00:00 UTC',
      subscribersProcessed: 84,
      totalBilled: 3024.00,
      status: 'success'
    }
  ]);

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const fetchSubscriptions = async () => {
    try {
      const res = await fetch('/api/subscriptions');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setSubscriptions(json.data);
      }
    } catch (e) {
      console.error('Failed to load subscriptions:', e);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
    const interval = setInterval(fetchSubscriptions, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleUpdateStatus = async (subId: string, newStatus: 'active' | 'paused' | 'cancelled') => {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === subId ? { ...s, status: newStatus } : s))
    );
    try {
      await fetch('/api/subscriptions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: subId, status: newStatus })
      });
      fetchSubscriptions();
      setActionNotice(`Langganan #${subId} berhasil diperbarui menjadi ${newStatus.toUpperCase()}`);
      setTimeout(() => setActionNotice(null), 4000);
    } catch (e) {
      console.error('Failed to update subscription:', e);
    }
  };

  const filteredSubs = subscriptions.filter((s) => {
    const matchesSearch =
      s.customerName.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.packTitle.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'all' || s.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* Toast Notice */}
      {actionNotice && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 font-bold text-xs flex items-center justify-between shadow-sm">
          <span>{actionNotice}</span>
          <button onClick={() => setActionNotice(null)}>✕</button>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Manajemen Paket Cleanse & Langganan</h1>
        <p className="text-xs text-[#717A67] font-medium mt-0.5">
          Pemantauan langganan detoks berulang, pause/resume pelanggan, dan log eksekusi cron billing
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl bg-white border border-[#E2E8DC] shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black">
            <Repeat size={24} />
          </div>
          <div>
            <span className="text-xs font-bold text-[#717A67] block">Pelanggan Aktif</span>
            <span className="text-2xl font-black text-slate-900">88 Member</span>
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-[#E2E8DC] shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-black">
            <Calendar size={24} />
          </div>
          <div>
            <span className="text-xs font-bold text-[#717A67] block">Recurring MRR</span>
            <span className="text-2xl font-black text-[#306C00]">Rp 185.500.000 / bln</span>
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-[#E2E8DC] shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <span className="text-xs font-bold text-[#717A67] block">Cron Billing SLA</span>
            <span className="text-2xl font-black text-slate-900">100% On-Time</span>
          </div>
        </div>
      </div>

      {/* Subscriptions Table */}
      <div className="bg-white rounded-2xl border border-[#E2E8DC] shadow-sm overflow-hidden p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-extrabold text-lg text-slate-900">Daftar Langganan Member Aktif</h2>
            <p className="text-xs text-[#717A67]">Pengaturan jeda pengiriman atau pembatalan paket</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari member atau paket..."
                className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] text-xs font-medium focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8DC] text-[11px] font-black uppercase tracking-wider text-[#717A67] bg-[#F8FAF5]">
                <th className="py-3.5 px-4">MEMBER</th>
                <th className="py-3.5 px-4">PAKET DETOKS</th>
                <th className="py-3.5 px-4">TAGIHAN</th>
                <th className="py-3.5 px-4">JADWAL RENEWAL</th>
                <th className="py-3.5 px-4">STATUS</th>
                <th className="py-3.5 px-4 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8DC] text-xs">
              {filteredSubs.map((sub) => (
                <tr key={sub.id} className="hover:bg-[#F8FAF5]/60 transition-colors">
                  <td className="py-4 px-4">
                    <span className="font-extrabold text-slate-900 block">{sub.customerName}</span>
                    <span className="text-[11px] text-[#717A67]">{sub.email}</span>
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-800">{sub.packTitle}</td>
                  <td className="py-4 px-4">
                    <span className="font-black text-[#306C00]">{formatCurrency(sub.priceRate)}</span>
                    <span className="text-[10px] text-slate-500 block font-medium">Auto -{sub.discountPercentage}% Off</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-bold text-slate-700 block">{sub.renewalDay}</span>
                    <span className="text-[10px] text-[#717A67]">Next: {sub.nextBillingDate}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase border ${
                        sub.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : sub.status === 'paused'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : 'bg-rose-100 text-rose-800 border-rose-300'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {sub.status === 'active' ? (
                        <button
                          onClick={() => handleUpdateStatus(sub.id, 'paused')}
                          className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs border border-amber-200"
                        >
                          Pause
                        </button>
                      ) : sub.status === 'paused' ? (
                        <button
                          onClick={() => handleUpdateStatus(sub.id, 'active')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-200"
                        >
                          Resume
                        </button>
                      ) : null}

                      {sub.status !== 'cancelled' && (
                        <button
                          onClick={() => handleUpdateStatus(sub.id, 'cancelled')}
                          className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold text-xs border border-rose-200"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Cron Execution Logs */}
      <div className="bg-white rounded-2xl border border-[#E2E8DC] shadow-sm p-6 space-y-4">
        <div>
          <h2 className="font-extrabold text-lg text-slate-900">Log Eksekusi Cron Job Pembayaran Berulang (Recurring Billing)</h2>
          <p className="text-xs text-[#717A67]">Audit otomatisasi charging kartu kredit & auto-debit langganan</p>
        </div>

        <div className="space-y-3">
          {cronLogs.map((log) => (
            <div
              key={log.id}
              className="p-4 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="flex items-center gap-2 font-mono font-bold text-slate-900 mb-1">
                  <Clock size={14} className="text-[#306C00]" />
                  <span>{log.jobName}</span>
                </div>
                <span className="text-[11px] text-[#717A67]">Eksekusi: {log.executedAt}</span>
              </div>

              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#717A67] block">Processed</span>
                  <span className="font-extrabold text-slate-900">{log.subscribersProcessed} Member</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#717A67] block">Total Billed</span>
                  <span className="font-black text-[#306C00]">{formatCurrency(log.totalBilled)}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
                  {log.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
