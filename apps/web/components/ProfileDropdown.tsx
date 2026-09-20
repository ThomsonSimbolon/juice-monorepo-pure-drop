'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  ChevronDown,
  LogOut,
  Package,
  Sparkles,
  MapPin,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

interface ProfileDropdownProps {
  user?: {
    fullName: string;
    email: string;
    avatarUrl?: string;
    rewardPoints?: number;
    role?: string;
  };
}

export function ProfileDropdown({
  user = {
    fullName: 'Emma Watson',
    email: 'emma.wellness@example.com',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBYSTwcFIlua6BJT8nVXIY4wkYM0a9dyKRm4NhJWbCDoA-8PcaqqKpk7MrgJRzbneIb3Oa5Pn8FhNi9tCq03gXAYP0YY5a7HbRrVsJzkdYWMqwEybVbmBRFUAZBMyjLzWaq5-gyh2xTApUOr9X9k_lxYNRO5MF7a-Nl3o8JfChkm25Rwp_373UCNw6TIf_tIFfHRABMl41uT5KNiZpEUWlPIaM9nvpLtuzWPicTJWI0Qjf6Qppjuwjv',
    rewardPoints: 320,
    role: 'customer'
  }
}: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setIsOpen(false);
      router.push('/login');
      router.refresh();
    } catch (e) {
      console.error('Logout error:', e);
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1.5 rounded-full hover:bg-[#F2F9ED] border border-transparent hover:border-[#E2E8DC] transition-all group outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0 active:outline-none select-none"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <img
          src={user.avatarUrl}
          alt={user.fullName}
          className="w-8 h-8 rounded-full object-cover ring-2 ring-[#E1F2D7] group-hover:ring-[#5EAA2B] transition-all"
        />
        <span className="hidden xl:inline text-xs font-bold text-[#131B2E] group-hover:text-[#306C00] transition-colors">
          Emma W.
        </span>
        <ChevronDown
          size={14}
          className={`text-slate-400 group-hover:text-[#306C00] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#306C00]' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu Modal */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-3xl shadow-2xl shadow-slate-900/10 border border-[#EAEDFF] overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          {/* User Header Profile Card */}
          <div className="p-4 bg-gradient-to-br from-[#F8FAF5] to-[#F2F9ED] border-b border-[#EAEDFF]">
            <div className="flex items-center gap-3">
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-extrabold text-[#131B2E] truncate">
                  {user.fullName}
                </h4>
                <p className="text-[11px] text-[#64748B] truncate">{user.email}</p>
              </div>
            </div>

            {/* Loyalty Points Pill */}
            <div className="mt-3 flex items-center justify-between bg-white px-3 py-1.5 rounded-2xl border border-[#E2E8DC] text-xs">
              <span className="text-[#64748B] font-semibold text-[11px]">PureDrop Points</span>
              <span className="font-extrabold text-[#306C00] flex items-center gap-1">
                <Sparkles size={12} className="text-[#5EAA2B]" />
                {user.rewardPoints || 320} Pts
              </span>
            </div>
          </div>

          {/* Navigation Links inside Dropdown */}
          <div className="p-2 space-y-0.5">
            <Link
              href="/orders"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[#414939] hover:bg-[#F8FAF5] hover:text-[#306C00] transition-colors"
            >
              <div className="w-7 h-7 rounded-xl bg-[#E1F2D7] text-[#306C00] flex items-center justify-center shrink-0">
                <Package size={14} />
              </div>
              <div className="flex-1">
                <div>Pesanan Saya</div>
                <div className="text-[10px] text-slate-400 font-normal">Lacak pesanan & pengantaran</div>
              </div>
            </Link>

            <Link
              href="/cleanse"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[#414939] hover:bg-[#F8FAF5] hover:text-[#306C00] transition-colors"
            >
              <div className="w-7 h-7 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Sparkles size={14} />
              </div>
              <div className="flex-1">
                <div>Cleanse & Detox Plans</div>
                <div className="text-[10px] text-slate-400 font-normal">Paket detoks 1, 3, 5 hari</div>
              </div>
            </Link>

            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[#414939] hover:bg-[#F8FAF5] hover:text-[#306C00] transition-colors"
            >
              <div className="w-7 h-7 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <ShieldCheck size={14} />
              </div>
              <div className="flex-1">
                <div>Ganti Role / Switch Portal</div>
                <div className="text-[10px] text-slate-400 font-normal">KDS, Kurir, atau Super Admin</div>
              </div>
            </Link>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#EAEDFF] my-1 mx-3" />

          {/* Integrated Logout Button inside Dropdown */}
          <div className="p-2">
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors text-left disabled:opacity-50 cursor-pointer outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0 active:outline-none"
            >
              <div className="w-7 h-7 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <LogOut size={14} />
              </div>
              <span>{isLoggingOut ? 'Sedang keluar...' : 'Keluar / Log Out'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
