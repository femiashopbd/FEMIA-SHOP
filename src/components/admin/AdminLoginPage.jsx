import React, { useState } from 'react';
import { Lock, ShieldCheck, Sparkles, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function AdminLoginPage() {
  const { verifyAdminPin, navigateTo, settings } = useStore();
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = verifyAdminPin(pin);
    if (!ok) {
      setError('Invalid Admin PIN. Please check and try again.');
    } else {
      setPin('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-rose-100 overflow-hidden animate-slide-up">
        {/* Top Brand Banner */}
        <div className="bg-gradient-to-r from-rose-700 to-rose-600 px-6 py-7 text-white text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center mx-auto mb-3 shadow-md">
            <Sparkles className="w-6 h-6 text-amber-200" />
          </div>
          <h1 className="font-serif text-2xl font-bold tracking-tight">
            {settings.brandName}
          </h1>
          <p className="text-xs text-rose-100 mt-1 font-medium">
            Private Store Management Portal
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5 text-slate-800">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold">Administrator Sign In</h2>
              <p className="text-[11px] text-slate-500">
                Enter your security PIN to access orders, inventory &amp; settings
              </p>
            </div>
          </div>

          {error && (
            <div className="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-route-pin"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Admin PIN / Password
            </label>
            <div className="relative">
              <input
                id="admin-route-pin"
                type={showPin ? 'text' : 'password'}
                autoFocus
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter PIN"
                className="w-full pl-4 pr-11 py-3 rounded-xl border border-rose-200 bg-rose-50/40 text-base font-mono tracking-[0.25em] focus:outline-none focus:border-rose-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPin((v) => !v)}
                aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              Default PIN: <span className="font-mono font-bold text-slate-600">1234</span>{' '}
              (changeable inside Store Settings)
            </p>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-lg shadow-rose-200 transition-all cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Unlock Admin Dashboard</span>
          </button>

          <div className="pt-2 border-t border-slate-100 text-center">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Storefront</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
