import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Zap, ShieldCheck, Truck } from 'lucide-react';
import { HERO_BANNERS, FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';
import { useStore } from '../../context/StoreContext';

export default function HeroSlider() {
  const { selectCategory } = useStore();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleCta = (targetCategory) => {
    selectCategory(targetCategory);
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const banner = HERO_BANNERS[current];

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6">
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={`relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-r ${banner.bgGradient} text-white shadow-lg shadow-rose-900/10 transition-all duration-500`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 items-center min-h-[300px] sm:min-h-[370px]">
          {/* Left Copy */}
          <div className="md:col-span-7 p-6 sm:p-10 lg:p-12 z-10 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[11px] font-bold tracking-wider uppercase text-amber-200 mb-3">
              <Zap className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              {banner.badge}
            </span>

            <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold leading-tight mb-3">
              {banner.title}
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-rose-50/90 max-w-xl leading-relaxed mb-6">
              {banner.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCta(banner.targetCategory)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-rose-700 hover:bg-rose-50 font-bold text-sm shadow-md transition-transform active:scale-95 cursor-pointer"
              >
                <span>{banner.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="hidden sm:flex items-center gap-4 text-xs text-white/90 ml-2">
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-4 h-4 text-amber-300" /> COD All BD
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-amber-300" /> 100% Original
                </span>
              </div>
            </div>
          </div>

          {/* Right Featured Visual */}
          <div className="md:col-span-5 relative h-52 sm:h-64 md:h-[370px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/50 via-transparent to-transparent z-10 pointer-events-none" />
            <img
              src={banner.image}
              alt={banner.title}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
              }}
              className="w-full h-full object-cover object-center transition-transform duration-700 scale-105"
            />
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={() =>
            setCurrent((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)
          }
          aria-label="Previous banner"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-xs text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setCurrent((prev) => (prev + 1) % HERO_BANNERS.length)}
          aria-label="Next banner"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-xs text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dot Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_BANNERS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === current ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
