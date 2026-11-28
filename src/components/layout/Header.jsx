import React, { useMemo, useState } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  PackageSearch,
  X,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, getEffectivePrice } from '../../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';

export default function Header() {
  const {
    products,
    categories,
    selectedCategory,
    selectCategory,
    searchQuery,
    setSearchQuery,
    cartCount,
    cartSubtotal,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsTrackOrderOpen,
    setActiveProductId,
    setActiveView,
  } = useStore();

  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter((p) => {
        const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
        const textMatch =
          p.name.toLowerCase().includes(q) ||
          p.subCategory?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q);
        return catMatch && textMatch;
      })
      .slice(0, 5);
  }, [products, searchQuery, selectedCategory]);

  const handleLogoClick = () => {
    setActiveView('store');
    selectCategory('all');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-3 sm:gap-5">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 shrink-0 group text-left cursor-pointer"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-rose-600 to-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-200 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                  FEMIA <span className="text-rose-600">SHOP</span>
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 -mt-0.5 hidden sm:block">
                Authentic Fashion & Beauty BD
              </p>
            </div>
          </button>

          {/* Desktop Search Bar with Category Filter */}
          <div className="hidden md:flex flex-1 max-w-2xl relative">
            <div className="flex w-full items-center bg-rose-50/60 border border-rose-200/80 rounded-xl focus-within:ring-2 focus-within:ring-rose-500/30 focus-within:border-rose-500 focus-within:bg-white transition-all overflow-hidden">
              <div className="relative flex items-center border-r border-rose-200/80 bg-rose-50/80">
                <select
                  aria-label="Filter search by category"
                  value={selectedCategory}
                  onChange={(e) => selectCategory(e.target.value)}
                  className="appearance-none bg-transparent pl-3.5 pr-8 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 pointer-events-none" />
              </div>

              <div className="relative flex-1 flex items-center">
                <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setIsSearchFocused(false), 180)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 3-piece, Jamdani saree, lipstick, serum..."
                  className="w-full px-3 py-2.5 text-sm bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="p-1.5 mr-1 text-slate-400 hover:text-slate-600 rounded-full"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Instant Live Search Dropdown */}
            {isSearchFocused && searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-rose-100 overflow-hidden z-50">
                {quickResults.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {quickResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onMouseDown={() => {
                          setActiveProductId(item.id);
                          setIsSearchFocused(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-rose-50/70 transition-colors text-left"
                      >
                        <img
                          src={item.image || FALLBACK_PRODUCT_IMAGE}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                          }}
                          className="w-11 h-11 rounded-lg object-cover border border-slate-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-800 truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500">{item.subCategory}</p>
                        </div>
                        <span className="text-sm font-bold text-rose-600 shrink-0">
                          {formatBDT(getEffectivePrice(item))}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-5 text-center text-sm text-slate-500">
                    No matching products found for &ldquo;{searchQuery}&rdquo;
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsTrackOrderOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100/80 text-rose-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              <PackageSearch className="w-4 h-4" />
              <span>Track Order</span>
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 sm:p-2.5 rounded-xl hover:bg-rose-50 text-slate-700 hover:text-rose-600 transition-colors cursor-pointer"
              aria-label="Open wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-2.5 sm:px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm shadow-rose-200 transition-all cursor-pointer"
              aria-label="Open shopping cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <div className="hidden sm:flex flex-col items-start leading-none">
                <span className="text-[10px] text-rose-100 font-medium">Cart</span>
                <span className="text-xs font-bold">{formatBDT(cartSubtotal)}</span>
              </div>
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-white text-rose-600 text-xs font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-2.5 md:hidden">
          <div className="flex items-center bg-rose-50/70 border border-rose-200/80 rounded-xl px-3 py-2 focus-within:bg-white focus-within:border-rose-500">
            <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dresses, sarees, lipsticks..."
              className="w-full text-sm bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-slate-600 p-0.5"
                aria-label="Clear mobile search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
