'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Sparkles, ChefHat, Bike, ShieldCheck, Layers } from 'lucide-react';
import { useCartStore } from '@juice/store';

export default function Navbar() {
  const pathname = usePathname();
  const itemCount = useCartStore((state) => state.getItemCount());

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
    { href: '/cleanse', label: 'Cleanse Plans' },
    { href: '/orders', label: 'Track Order' }
  ];

  const rolePortals = [
    { href: '/operator', label: 'KDS', icon: ChefHat, badge: 'Kitchen' },
    { href: '/courier', label: 'Courier', icon: Bike, badge: 'Dispatch' },
    { href: '/admin', label: 'Admin', icon: ShieldCheck, badge: 'Owner' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#F2F3FF] shadow-botanical-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqfN-r5AjCfEaBRkGLooYtobk-RtBVYo6-GAMl0bsLwvd3fCwXURqgKmEHz_6hZt78UUeA1ffc7VKNH68Ar-5b5GJ5Y6p0vDW5hXU2xfAD5R_etR2StdzEhr8gjELTCvse7XAJCYicKECX72Ulp1aERCUXNwLVHNNmKJDJ73FXrc2ck5Tlx1SWpJTngbx4bgCJTAsiQSSbMIqANFOTUWKfSxaqJqZ8o5TssJ5AovUHJDmj6IPD7ztr"
              alt="PureDrop Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#306C00] tracking-tight">PureDrop</span>
            <span className="block text-[10px] font-bold text-[#5EAA2B] tracking-wider uppercase -mt-1">
              Cold-Pressed Organic
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-bold transition-colors relative py-1 flex items-center gap-1.5 ${
                  isActive ? 'text-[#306C00]' : 'text-[#54634E] hover:text-[#306C00]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5EAA2B] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Multi-Role Quick Portals */}
        <div className="hidden md:flex items-center gap-1.5 bg-[#F8FAF5] p-1 rounded-full border border-[#EAEDFF]">
          {rolePortals.map((portal) => {
            const Icon = portal.icon;
            const isActive = pathname === portal.href || pathname.startsWith(portal.href + '/');
            return (
              <Link
                key={portal.href}
                href={portal.href}
                className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold flex items-center gap-1.5 transition-all ${
                  isActive
                    ? 'bg-[#5EAA2B] text-white shadow-sm'
                    : 'text-[#54634E] hover:bg-[#E1F2D7] hover:text-[#306C00]'
                }`}
              >
                <Icon size={12} />
                <span>{portal.label}</span>
              </Link>
            );
          })}
        </div>

        {/* User & Cart Actions */}
        <div className="flex items-center gap-3">
          {/* Loyalty Badge */}
          <div className="hidden sm:flex items-center gap-1.5 bg-[#E1F2D7] px-3 py-1 rounded-full border border-[#D7E8CD]">
            <Sparkles size={13} className="text-[#306C00]" />
            <span className="text-xs font-bold text-[#163800]">320 Pts</span>
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-2">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYSTwcFIlua6BJT8nVXIY4wkYM0a9dyKRm4NhJWbCDoA-8PcaqqKpk7MrgJRzbneIb3Oa5Pn8FhNi9tCq03gXAYP0YY5a7HbRrVsJzkdYWMqwEybVbmBRFUAZBMyjLzWaq5-gyh2xTApUOr9X9k_lxYNRO5MF7a-Nl3o8JfChkm25Rwp_373UCNw6TIf_tIFfHRABMl41uT5KNiZpEUWlPIaM9nvpLtuzWPicTJWI0Qjf6Qppjuwjv"
              alt="Emma Watson"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-[#E1F2D7]"
            />
            <span className="hidden xl:inline text-xs font-bold text-[#131B2E]">Emma W.</span>
          </div>

          {/* Cart Icon */}
          <Link
            href="/cart"
            className="relative p-2 rounded-full bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#131B2E] transition-all border border-[#EAEDFF]"
          >
            <ShoppingBag size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#5EAA2B] text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
