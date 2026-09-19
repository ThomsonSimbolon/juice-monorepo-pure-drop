import React from 'react';
import Link from 'next/link';
import { Droplets, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#EAEDFF] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-[#306C00]">PureDrop</span>
            </div>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Handcrafted cold-pressed botanical juices, restorative detox cleanse programs, and living smoothies. Delivered chilled in sustainable glass bottles.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4B8C20] bg-[#E1F2D7] px-3 py-1.5 rounded-full w-fit">
              <ShieldCheck size={14} />
              <span>100% Certified Organic Produce</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#131B2E] uppercase tracking-wider mb-4">Explore Menu</h4>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><Link href="/menu" className="hover:text-[#306C00]">Cold-Pressed Juices</Link></li>
              <li><Link href="/menu" className="hover:text-[#306C00]">Superfood Smoothies</Link></li>
              <li><Link href="/cleanse" className="hover:text-[#306C00]">Detox Cleanse Programs</Link></li>
              <li><Link href="/menu" className="hover:text-[#306C00]">Immunity Booster Shots</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#131B2E] uppercase tracking-wider mb-4">Multi-Role Portals</h4>
            <ul className="space-y-2.5 text-sm text-[#64748B]">
              <li><Link href="/operator" className="hover:text-[#306C00]">Kitchen Display System (KDS)</Link></li>
              <li><Link href="/courier" className="hover:text-[#306C00]">Courier Dispatch Portal</Link></li>
              <li><Link href="/admin" className="hover:text-[#306C00]">Super Admin Dashboard</Link></li>
              <li><Link href="/orders" className="hover:text-[#306C00]">Customer Live Tracking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#131B2E] uppercase tracking-wider mb-4">Architecture Stack</h4>
            <div className="text-xs text-[#54634E] space-y-2 leading-relaxed bg-[#F8FAF5] p-4 rounded-2xl border border-[#E1F2D7]">
              <p><strong className="text-[#306C00]">Monorepo:</strong> Turborepo + npm workspaces</p>
              <p><strong className="text-[#306C00]">Web:</strong> Next.js 14 App Router</p>
              <p><strong className="text-[#306C00]">Mobile:</strong> React Native Expo SDK 51</p>
              <p><strong className="text-[#306C00]">Database:</strong> MySQL 8.0+ via Prisma ORM</p>
              <p><strong className="text-[#306C00]">State:</strong> Zustand Shared Store</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#F2F3FF] flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] gap-4">
          <p>© 2026 PureDrop Organic Systems Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Nourishment</span>
            <span>Zero-Waste Glass Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
