import React from 'react';
import { Heart, ShoppingCart, Zap, Star, Flame } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, getDiscountPercent, getEffectivePrice } from '../../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';

export default function ProductCard({ product, showUrgencyBar = false }) {
  const { wishlist, toggleWishlist, addToCart, orderNow, setActiveProductId, settings } =
    useStore();

  const isWishlisted = wishlist.includes(product.id);
  const effectivePrice = getEffectivePrice(product);
  const discountPct = getDiscountPercent(product.price, product.discountPrice);
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= (settings.lowStockThreshold || 6);

  return (
    <article className="group bg-white rounded-2xl border border-rose-100/90 shadow-xs hover:shadow-xl hover:shadow-rose-900/5 hover:border-rose-200 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image Area */}
      <div className="relative aspect-[4/4.3] bg-rose-50/40 overflow-hidden">
        <button
          type="button"
          onClick={() => setActiveProductId(product.id)}
          className="w-full h-full block cursor-pointer"
          aria-label={`View details for ${product.name}`}
        >
          <img
            src={product.image || FALLBACK_PRODUCT_IMAGE}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </button>

        {/* Top-Left Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 pointer-events-none">
          {discountPct > 0 && (
            <span className="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[11px] font-extrabold shadow-sm">
              -{discountPct}%
            </span>
          )}
          {product.isFlashSale && !isOutOfStock && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500 text-white text-[10px] font-bold shadow-sm">
              <Zap className="w-3 h-3 fill-white" /> FLASH
            </span>
          )}
        </div>

        {/* Top-Right Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-xs ${
            isWishlisted
              ? 'bg-rose-600 text-white'
              : 'bg-white/90 text-slate-600 hover:text-rose-600 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Out of stock overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/55 flex items-center justify-center">
            <span className="px-3 py-1.5 rounded-full bg-white text-slate-900 text-xs font-extrabold tracking-wide uppercase">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-semibold text-rose-600 truncate">
            {product.subCategory || product.category}
          </span>
          <div className="flex items-center gap-1 text-xs shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-bold text-slate-800">{product.rating}</span>
            <span className="text-slate-400 text-[11px]">({product.reviewCount})</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveProductId(product.id)}
          className="text-left cursor-pointer"
        >
          <h3 className="text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-rose-600 transition-colors line-clamp-2 min-h-[2.4em] leading-snug">
            {product.name}
          </h3>
        </button>

        {/* Price Row */}
        <div className="mt-2 flex items-baseline gap-2 flex-wrap">
          <span className="text-base sm:text-lg font-extrabold text-rose-600">
            {formatBDT(effectivePrice)}
          </span>
          {discountPct > 0 && (
            <span className="text-xs text-slate-400 line-through font-medium">
              {formatBDT(product.price)}
            </span>
          )}
        </div>

        {/* Urgency / Stock Indicator */}
        {(showUrgencyBar || isLowStock) && !isOutOfStock && (
          <div className="mt-2">
            <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
              <span className="inline-flex items-center gap-1 text-amber-700">
                <Flame className="w-3 h-3 text-rose-600 fill-rose-500" />
                Only {product.stock} left!
              </span>
              <span className="text-slate-400">{product.soldCount || 0} sold</span>
            </div>
            <div className="w-full h-1.5 bg-rose-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-600 to-amber-500 rounded-full"
                style={{
                  width: `${Math.min(92, Math.max(25, 100 - product.stock * 8))}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-auto pt-3 grid grid-cols-2 gap-1.5 sm:gap-2">
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => addToCart(product)}
            className="flex items-center justify-center gap-1 px-2 py-2 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100 text-rose-700 text-[11px] sm:text-xs font-bold transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Add Cart</span>
          </button>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => orderNow(product)}
            className="flex items-center justify-center gap-1 px-2 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[11px] sm:text-xs font-bold shadow-xs transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Order Now</span>
          </button>
        </div>
      </div>
    </article>
  );
}
