import React, { useEffect, useMemo, useState } from 'react';
import { Zap, Clock } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ProductCard from './ProductCard';

export default function FlashSaleSection() {
  const { products } = useStore();

  // Live countdown to midnight (or rolling 6h+ flash deal window)
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 6 * 3600 : prev - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const flashProducts = useMemo(
    () => products.filter((p) => p.isFlashSale),
    [products]
  );

  if (flashProducts.length === 0) return null;

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 mt-8 sm:mt-10">
      <div className="rounded-3xl bg-gradient-to-br from-rose-50 via-white to-amber-50/70 border border-rose-200/80 p-4 sm:p-6 shadow-xs">
        {/* Flash Sale Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-md shadow-rose-200">
              <Zap className="w-5 h-5 fill-amber-300 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Flash Sale
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold">
                  LIVE NOW
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Limited-stock deals • Grab yours before timer ends
              </p>
            </div>
          </div>

          {/* Real-time Countdown Timer */}
          <div className="flex items-center gap-2 self-start sm:self-auto bg-white px-3.5 py-2 rounded-2xl border border-rose-200 shadow-xs">
            <Clock className="w-4 h-4 text-rose-600" />
            <span className="text-xs font-semibold text-slate-600 mr-1">Ending in:</span>
            <div className="flex items-center gap-1 font-mono font-bold text-sm">
              <span className="px-2 py-1 rounded-lg bg-slate-900 text-white">{hours}</span>
              <span className="text-rose-600">:</span>
              <span className="px-2 py-1 rounded-lg bg-slate-900 text-white">{mins}</span>
              <span className="text-rose-600">:</span>
              <span className="px-2 py-1 rounded-lg bg-rose-600 text-white">{secs}</span>
            </div>
          </div>
        </div>

        {/* Flash Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {flashProducts.map((product) => (
            <ProductCard key={product.id} product={product} showUrgencyBar />
          ))}
        </div>
      </div>
    </section>
  );
}
