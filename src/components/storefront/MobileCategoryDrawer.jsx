import React from 'react';
import { X, ChevronRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function MobileCategoryDrawer() {
  const {
    isMobileCategoryDrawerOpen,
    setIsMobileCategoryDrawerOpen,
    categories,
    selectedCategory,
    selectCategory,
    setActiveView,
  } = useStore();

  if (!isMobileCategoryDrawerOpen) return null;

  const choose = (slug) => {
    setActiveView('store');
    selectCategory(slug);
    setIsMobileCategoryDrawerOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById('catalog-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end animate-fade-in"
      onClick={() => setIsMobileCategoryDrawerOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Browse Categories"
        onClick={(e) => e.stopPropagation()}
        className="w-full bg-white rounded-t-3xl max-h-[80vh] overflow-y-auto p-5 animate-slide-up"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold text-slate-900">Browse Categories</h2>
          <button
            type="button"
            onClick={() => setIsMobileCategoryDrawerOpen(false)}
            className="p-1.5 rounded-full bg-rose-50 text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2 pb-4">
          <button
            type="button"
            onClick={() => choose('all')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-sm font-bold ${
              selectedCategory === 'all'
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-rose-50/60 text-slate-800 border-rose-100'
            }`}
          >
            <span>✨ All Products</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => choose(cat.slug)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-sm font-bold ${
                selectedCategory === cat.slug
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white text-slate-800 border-slate-200'
              }`}
            >
              <div className="text-left">
                <span>
                  {cat.icon} {cat.name}
                </span>
                {cat.subCategories?.length > 0 && (
                  <p
                    className={`text-[11px] font-normal mt-0.5 ${
                      selectedCategory === cat.slug ? 'text-rose-100' : 'text-slate-500'
                    }`}
                  >
                    {cat.subCategories.join(' • ')}
                  </p>
                )}
              </div>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
