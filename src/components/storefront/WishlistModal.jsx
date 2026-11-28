import React, { useMemo } from 'react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, getEffectivePrice } from '../../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';

export default function WishlistModal() {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    products,
    toggleWishlist,
    addToCart,
    setActiveProductId,
  } = useStore();

  const savedProducts = useMemo(
    () => products.filter((p) => wishlist.includes(p.id)),
    [products, wishlist]
  );

  if (!isWishlistOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end animate-fade-in"
      onClick={() => setIsWishlistOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-right"
      >
        <div className="px-5 py-4 border-b border-rose-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />
            <h2 className="text-base font-extrabold text-slate-900">
              Saved Wishlist ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            className="p-1.5 rounded-full hover:bg-rose-50 text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedProducts.length === 0 ? (
            <div className="text-center py-16 px-4">
              <Heart className="w-12 h-12 text-rose-200 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-800">Your wishlist is empty</h3>
              <p className="text-xs text-slate-500 mt-1">
                Tap the heart icon on any dress, saree, or cosmetic to save it for later.
              </p>
            </div>
          ) : (
            savedProducts.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 rounded-2xl border border-rose-100 bg-rose-50/30"
              >
                <img
                  src={item.image || FALLBACK_PRODUCT_IMAGE}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                  }}
                  onClick={() => {
                    setIsWishlistOpen(false);
                    setActiveProductId(item.id);
                  }}
                  className="w-18 h-20 rounded-xl object-cover shrink-0 cursor-pointer"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h4
                      onClick={() => {
                        setIsWishlistOpen(false);
                        setActiveProductId(item.id);
                      }}
                      className="text-xs font-bold text-slate-900 line-clamp-2 cursor-pointer hover:text-rose-600"
                    >
                      {item.name}
                    </h4>
                    <p className="text-sm font-extrabold text-rose-600 mt-1">
                      {formatBDT(getEffectivePrice(item))}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      disabled={item.stock <= 0}
                      onClick={() => {
                        addToCart(item);
                        setIsWishlistOpen(false);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-45 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.id)}
                      aria-label="Remove from wishlist"
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
