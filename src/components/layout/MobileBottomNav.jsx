import React from 'react';
import { Home, LayoutGrid, ShoppingBag, PackageSearch, Heart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function MobileBottomNav() {
  const {
    cartCount,
    wishlist,
    selectCategory,
    setIsCartOpen,
    setIsTrackOrderOpen,
    setIsMobileCategoryDrawerOpen,
    setIsWishlistOpen,
  } = useStore();

  const handleHome = () => {
    selectCategory('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-rose-100 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-safe"
    >
      <div className="grid grid-cols-5 items-center h-15">
        <button
          type="button"
          onClick={handleHome}
          className="flex flex-col items-center justify-center gap-0.5 text-rose-600 font-semibold text-[11px] py-1.5"
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => setIsMobileCategoryDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-600 hover:text-rose-600 font-medium text-[11px] py-1.5"
        >
          <LayoutGrid className="w-5 h-5" />
          <span>Categories</span>
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 text-slate-700 hover:text-rose-600 font-semibold text-[11px] py-1.5"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-rose-600" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Cart</span>
        </button>

        <button
          type="button"
          onClick={() => setIsTrackOrderOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-slate-600 hover:text-rose-600 font-medium text-[11px] py-1.5"
        >
          <PackageSearch className="w-5 h-5" />
          <span>Track</span>
        </button>

        <button
          type="button"
          onClick={() => setIsWishlistOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 text-slate-600 hover:text-rose-600 font-medium text-[11px] py-1.5"
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
                {wishlist.length}
              </span>
            )}
          </div>
          <span>Wishlist</span>
        </button>
      </div>
    </nav>
  );
}
