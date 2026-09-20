'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

interface LogoutButtonProps {
  className?: string;
  variant?: 'icon' | 'full';
  label?: string;
}

export function LogoutButton({
  className = '',
  variant = 'full',
  label = 'Keluar'
}: LogoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch (e) {
      console.error('Failed to logout:', e);
      setLoading(false);
    }
  };

  if (variant === 'icon') {
    return (
      <button
        onClick={handleLogout}
        disabled={loading}
        title="Logout / Keluar"
        className={`p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors disabled:opacity-50 ${className}`}
      >
        <LogOut size={16} />
      </button>
    );
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors disabled:opacity-50 ${className}`}
    >
      <LogOut size={14} />
      <span>{loading ? 'Keluar...' : label}</span>
    </button>
  );
}
