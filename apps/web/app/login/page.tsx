'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  ChefHat,
  Bike,
  User,
  Sparkles,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Leaf
} from 'lucide-react';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '';
  const errorParam = searchParams.get('error') || '';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(
    errorParam === 'unauthorized_role'
      ? 'Akses Ditolak: Akun Anda tidak memiliki izin yang sesuai untuk membuka portal tersebut.'
      : ''
  );

  const handleLogin = async (loginEmail: string, loginPass: string) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPass })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Gagal login. Periksa kembali email dan password Anda.');
        setLoading(false);
        return;
      }

      // Redirect based on role or callbackUrl
      if (callbackUrl && !callbackUrl.includes('/login')) {
        router.push(callbackUrl);
      } else {
        const role = data.user?.role;
        if (role === 'admin') router.push('/admin');
        else if (role === 'operator') router.push('/operator');
        else if (role === 'courier') router.push('/courier');
        else router.push('/');
      }
      router.refresh();
    } catch (err) {
      setErrorMessage('Terjadi kendala jaringan saat menghubungi server.');
      setLoading(false);
    }
  };

  const handleQuickDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('password123');
    handleLogin(demoEmail, 'password123');
  };

  return (
    <div className="min-h-screen bg-[#F8FAF5] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
          <div className="w-12 h-12 rounded-2xl bg-[#5EAA2B] flex items-center justify-center text-white shadow-lg shadow-[#5EAA2B]/30 group-hover:scale-105 transition-transform">
            <Leaf className="w-7 h-7" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Pure<span className="text-[#5EAA2B]">Drop</span>
          </span>
        </Link>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Masuk ke Portal Multiplatform
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Autentikasi terpadu berbasis Role-Based Access Control (RBAC)
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white py-8 px-6 shadow-xl shadow-slate-200/50 rounded-3xl border border-slate-100 sm:px-10">
          {errorMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-700 text-sm">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Quick Demo Role Selector */}
          <div className="mb-6">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              ⚡ Quick Demo One-Click Login:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('admin@puresip.com')}
                disabled={loading}
                className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-[#5EAA2B] hover:bg-[#F2F9ED] text-left transition-all text-xs font-medium text-slate-800"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Super Admin</div>
                  <div className="text-[10px] text-slate-500">/admin</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('operator@puresip.com')}
                disabled={loading}
                className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-[#5EAA2B] hover:bg-[#F2F9ED] text-left transition-all text-xs font-medium text-slate-800"
              >
                <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <ChefHat className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Kitchen KDS</div>
                  <div className="text-[10px] text-slate-500">/operator</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('alex.courier@puresip.com')}
                disabled={loading}
                className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-[#5EAA2B] hover:bg-[#F2F9ED] text-left transition-all text-xs font-medium text-slate-800"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Bike className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Courier Driver</div>
                  <div className="text-[10px] text-slate-500">/courier</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo('emma.wellness@example.com')}
                disabled={loading}
                className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-[#5EAA2B] hover:bg-[#F2F9ED] text-left transition-all text-xs font-medium text-slate-800"
              >
                <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Customer</div>
                  <div className="text-[10px] text-slate-500">Storefront & App</div>
                </div>
              </button>
            </div>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-400 font-medium">atau masuk manual</span>
            </div>
          </div>

          {/* Form Login Manual */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin(email, password);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5EAA2B] focus:border-transparent text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5EAA2B] focus:border-transparent text-slate-900"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-semibold text-sm shadow-md shadow-[#5EAA2B]/20 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              {loading ? (
                <span>Memproses verifikasi...</span>
              ) : (
                <>
                  <span>Masuk ke Akun</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs text-slate-500 hover:text-slate-800 transition-colors">
              ← Kembali ke Beranda PureDrop
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAF5] flex items-center justify-center text-slate-500">Memuat portal login...</div>}>
      <LoginFormContent />
    </Suspense>
  );
}
