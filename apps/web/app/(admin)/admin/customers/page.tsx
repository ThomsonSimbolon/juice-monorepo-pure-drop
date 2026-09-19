'use client';

import React, { useState } from 'react';
import { Users, Search, Award, ShoppingBag, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { formatCurrency } from '@juice/shared';

interface CustomerItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  defaultAddress: string;
  rewardPoints: number;
  totalOrders: number;
  totalSpent: number;
  tier: 'Gold' | 'Silver' | 'Bronze';
}

export default function AdminCustomersPage() {
  const [customers] = useState<CustomerItem[]>([
    {
      id: 'usr_emma',
      fullName: 'Emma Watson',
      email: 'emma.wellness@example.com',
      phone: '+1 (555) 234-5678',
      defaultAddress: '742 Evergreen Terrace, Beverly Hills, CA 90210',
      rewardPoints: 320,
      totalOrders: 14,
      totalSpent: 312.50,
      tier: 'Gold'
    },
    {
      id: 'usr_alex',
      fullName: 'Alex Mercer',
      email: 'alex@example.com',
      phone: '+1 (555) 345-6789',
      defaultAddress: '104 Santa Monica Blvd, Suite 400',
      rewardPoints: 1290,
      totalOrders: 5,
      totalSpent: 485.00,
      tier: 'Gold'
    },
    {
      id: 'usr_marcus',
      fullName: 'Marcus Thorne',
      email: 'marcus.fit@example.com',
      phone: '+1 (555) 456-7890',
      defaultAddress: '55 Ocean Ave, Venice, CA 90291',
      rewardPoints: 180,
      totalOrders: 8,
      totalSpent: 168.00,
      tier: 'Silver'
    }
  ]);

  const [search, setSearch] = useState('');

  const filtered = customers.filter(
    (c) =>
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Manajemen Pelanggan (Customer Directory)</h1>
        <p className="text-xs text-[#717A67] font-medium mt-0.5">
          Daftar anggota loyalitas, riwayat belanja, dan saldo poin reward
        </p>
      </div>

      <div className="p-4 bg-white rounded-2xl border border-[#E2E8DC] shadow-sm flex items-center justify-between">
        <div className="relative w-full max-w-sm">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari pelanggan berdasarkan nama atau email..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] text-xs font-medium focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E2E8DC] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8DC] text-[11px] font-black uppercase tracking-wider text-[#717A67] bg-[#F8FAF5]">
                <th className="py-3.5 px-4">PELANGGAN</th>
                <th className="py-3.5 px-4">KONTAK</th>
                <th className="py-3.5 px-4">ALAMAT PENGANTARAN</th>
                <th className="py-3.5 px-4">POIN REWARD</th>
                <th className="py-3.5 px-4">TOTAL BELANJA</th>
                <th className="py-3.5 px-4 text-center">TIER</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8DC] text-xs">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-[#F8FAF5]/60">
                  <td className="py-4 px-4 font-black text-slate-900">
                    <span className="block">{c.fullName}</span>
                    <span className="text-[10px] text-[#717A67] font-mono">{c.id}</span>
                  </td>
                  <td className="py-4 px-4 text-slate-700">
                    <div className="flex items-center gap-1 text-[11px]">
                      <Mail size={12} className="text-[#5EAA2B]" />
                      <span>{c.email}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[#717A67] mt-0.5">
                      <Phone size={12} />
                      <span>{c.phone}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-slate-700 max-w-xs truncate">
                    <div className="flex items-center gap-1">
                      <MapPin size={12} className="text-[#306C00] shrink-0" />
                      <span className="truncate">{c.defaultAddress}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-900 border border-amber-300">
                      {c.rewardPoints} pts
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-black text-[#306C00] block">{formatCurrency(c.totalSpent)}</span>
                    <span className="text-[10px] text-slate-500 font-medium">{c.totalOrders} pesanan</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#F2F9ED] text-[#306C00] border border-[#5EAA2B]/30">
                      {c.tier} Member
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
