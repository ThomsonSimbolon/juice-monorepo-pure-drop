'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CupSoda,
  Package,
  Repeat,
  Users,
  Tag,
  Settings,
  Search,
  Calendar,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Bell,
  ArrowUpRight
} from 'lucide-react';
import { LogoutButton } from '@/components/LogoutButton';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [filterPeriod, setFilterPeriod] = useState<'today' | 'week' | 'month'>('today');

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Menu / Stock', icon: CupSoda },
    { href: '/admin/orders', label: 'Orders', icon: Package },
    { href: '/admin/subscriptions', label: 'Cleanse Club', icon: Repeat },
    { href: '/admin/customers', label: 'Customers', icon: Users },
    { href: '/admin/promotions', label: 'Coupons & Rewards', icon: Tag },
  ];

  return (
    <div className="h-screen w-full overflow-hidden bg-[#F8FAF5] flex text-slate-900 font-sans antialiased selection:bg-[#5EAA2B] selection:text-white">
      {/* Pinned Sidebar Navigation */}
      <aside className="w-64 h-screen bg-white border-r border-[#E2E8DC] flex flex-col shrink-0 z-20">
        {/* Brand Header */}
        <div className="h-20 px-6 border-b border-[#E2E8DC] flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#306C00] text-white flex items-center justify-center font-black shadow-md">
              <Sparkles size={20} />
            </div>
            <div>
              <span className="font-extrabold text-lg text-[#306C00] tracking-tight block">JUICE ADMIN</span>
              <span className="text-[10px] font-bold text-[#5EAA2B] tracking-wider uppercase">Owner Console</span>
            </div>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname?.startsWith(item.href);

            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                  isActive
                    ? 'bg-[#306C00] text-white shadow-sm'
                    : 'text-[#54634E] hover:bg-[#F2F9ED] hover:text-[#306C00]'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-white' : 'text-[#717A67]'} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="pt-6 mt-6 border-t border-[#E2E8DC]">
            <span className="px-3.5 text-[11px] font-bold uppercase tracking-wider text-[#717A67] block mb-2">
              Cross Portals
            </span>
            <Link
              href="/operator"
              target="_blank"
              className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-bold text-[#54634E] hover:bg-[#F2F9ED] hover:text-[#306C00] transition-colors"
            >
              <span>Kitchen KDS</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/courier"
              target="_blank"
              className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-bold text-[#54634E] hover:bg-[#F2F9ED] hover:text-[#306C00] transition-colors"
            >
              <span>Courier Portal</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-bold text-[#54634E] hover:bg-[#F2F9ED] hover:text-[#306C00] transition-colors"
            >
              <span>Live Storefront</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </nav>

        {/* User Card */}
        <div className="p-4 border-t border-[#E2E8DC] bg-white">
          <div className="p-2.5 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#306C00] text-white font-black text-xs flex items-center justify-center">
                AD
              </div>
              <div className="leading-tight">
                <span className="text-xs font-extrabold text-slate-900 block">Admin: Boss</span>
                <span className="text-[10px] text-[#5EAA2B] font-bold">Super Owner</span>
              </div>
            </div>
            <ShieldCheck size={16} className="text-[#306C00]" />
          </div>
        </div>
      </aside>

      {/* Right Column (Header, Scrollable Main Content, Footer) */}
      <div className="flex-1 h-screen flex flex-col min-w-0 overflow-hidden">
        {/* Pinned Top Header */}
        <header className="h-20 bg-white border-b border-[#E2E8DC] px-8 flex items-center justify-between shrink-0 z-10">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="relative w-full">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search orders, juices, customers..."
                className="w-full h-10 pl-10 pr-4 rounded-full bg-[#F8FAF5] border border-[#E2E8DC] text-xs font-medium focus:outline-none focus:border-[#306C00] transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Filter Period Dropdown */}
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] text-xs font-bold text-slate-700">
              <Calendar size={14} className="text-[#5EAA2B]" />
              <span>Filter:</span>
              <select
                value={filterPeriod}
                onChange={(e) => setFilterPeriod(e.target.value as 'today' | 'week' | 'month')}
                className="bg-transparent font-black text-[#306C00] focus:outline-none cursor-pointer"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>

            {/* Notification Bell */}
            <button className="relative p-2.5 rounded-full bg-[#F8FAF5] border border-[#E2E8DC] text-slate-600 hover:text-slate-900 transition-colors">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            </button>

            {/* Logout Button */}
            <LogoutButton variant="icon" />
          </div>
        </header>

        {/* Main View Body - Only this container scrolls */}
        <main className="flex-1 overflow-y-auto p-8 min-h-0">
          {children}
        </main>

        {/* Dedicated Admin Dashboard Footer (Deactivated / Commented out per user request) */}
        {/*
        <footer className="h-12 bg-white border-t border-[#E2E8DC] px-8 flex items-center justify-between text-xs text-[#717A67] shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#5EAA2B] animate-pulse" />
            <span className="font-bold text-slate-800">PureDrop Operations Console v2.1</span>
            <span className="text-[#E2E8DC]">|</span>
            <span>All Systems Operational</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-medium">
            <span>Store: #01 (Beverly Hills Flagship)</span>
            <span>MySQL 8.0 & Prisma ORM</span>
            <span className="font-mono text-slate-500">Node: Active</span>
          </div>
        </footer>
        */}
      </div>
    </div>
  );
}
