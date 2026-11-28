import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Star,
  Heart,
  ShoppingCart,
  Zap,
  Check,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  MessageSquarePlus,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, getDiscountPercent, getEffectivePrice } from '../../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';
import ProductCard from './ProductCard';

export default function ProductDetailModal() {
  const {
    activeProduct,
    setActiveProductId,
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    orderNow,
    submitProductReview,
    settings,
  } = useStore();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    if (activeProduct) {
      setSelectedSize(activeProduct.sizes?.[0] || 'Standard');
      setSelectedColor(activeProduct.colors?.[0]?.name || 'Default');
      setQuantity(1);
      setShowReviewForm(false);
    }
  }, [activeProduct]);

  const relatedProducts = useMemo(() => {
    if (!activeProduct) return [];
    const sameCategory = products.filter(
      (p) => p.id !== activeProduct.id && p.category === activeProduct.category
    );
    const others = products.filter(
      (p) => p.id !== activeProduct.id && p.category !== activeProduct.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [products, activeProduct]);

  if (!activeProduct) return null;

  const isWishlisted = wishlist.includes(activeProduct.id);
  const effectivePrice = getEffectivePrice(activeProduct);
  const discountPct = getDiscountPercent(activeProduct.price, activeProduct.discountPrice);
  const isOutOfStock = activeProduct.stock <= 0;

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    submitProductReview(activeProduct.id, {
      author: reviewAuthor,
      location: reviewLocation,
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewAuthor('');
    setReviewLocation('');
    setReviewComment('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={() => setActiveProductId(null)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={activeProduct.name}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-4xl max-h-[92vh] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-y-auto animate-slide-up"
      >
        {/* Top Sticky Modal Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-rose-100 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 truncate">
            <span className="uppercase tracking-wider">{activeProduct.subCategory}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">Product Details</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveProductId(null)}
            aria-label="Close product view"
            className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-100 text-slate-700 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          {/* Top 2-Column Product Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Image */}
            <div className="md:col-span-5 relative">
              <div className="aspect-[4/4.5] rounded-2xl overflow-hidden bg-rose-50/40 border border-rose-100 relative">
                <img
                  src={activeProduct.image || FALLBACK_PRODUCT_IMAGE}
                  alt={activeProduct.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                  }}
                  className="w-full h-full object-cover"
                />
                {discountPct > 0 && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-xl bg-rose-600 text-white text-xs font-extrabold shadow-md">
                    Save {discountPct}%
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => toggleWishlist(activeProduct.id)}
                  aria-label="Toggle wishlist"
                  className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md cursor-pointer ${
                    isWishlisted
                      ? 'bg-rose-600 text-white'
                      : 'bg-white/90 text-slate-700 hover:text-rose-600'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Details & Selectors */}
            <div className="md:col-span-7 flex flex-col">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    isOutOfStock
                      ? 'bg-red-100 text-red-700'
                      : activeProduct.stock <= (settings.lowStockThreshold || 6)
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {isOutOfStock
                    ? 'Out of Stock'
                    : activeProduct.stock <= (settings.lowStockThreshold || 6)
                    ? `Only ${activeProduct.stock} left in stock`
                    : `In Stock (${activeProduct.stock} available)`}
                </span>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {activeProduct.rating} ({activeProduct.reviewCount} reviews) •{' '}
                  {activeProduct.soldCount || 0} sold
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {activeProduct.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-rose-600">
                  {formatBDT(effectivePrice)}
                </span>
                {discountPct > 0 && (
                  <>
                    <span className="text-base text-slate-400 line-through">
                      {formatBDT(activeProduct.price)}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                      You save {formatBDT(activeProduct.price - effectivePrice)}
                    </span>
                  </>
                )}
              </div>

              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeProduct.description}
              </p>

              {/* Highlights */}
              {activeProduct.highlights?.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {activeProduct.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Size Selector */}
              {activeProduct.sizes?.length > 0 && (
                <div className="mt-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-700">
                      Select Size: <span className="text-rose-600">{selectedSize}</span>
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-rose-400'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Color / Shade Swatches */}
              {activeProduct.colors?.length > 0 && (
                <div className="mt-4">
                  <span className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2">
                    Shade / Color: <span className="text-rose-600">{selectedColor}</span>
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {activeProduct.colors.map((c) => {
                      const active = selectedColor === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? 'border-rose-600 bg-rose-50 text-rose-800 ring-2 ring-rose-500/20'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity & CTA Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2.5 text-slate-600 hover:text-rose-600 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-bold text-slate-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(Math.max(1, activeProduct.stock), q + 1))
                    }
                    aria-label="Increase quantity"
                    className="p-2.5 text-slate-600 hover:text-rose-600 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() =>
                    addToCart(activeProduct, {
                      size: selectedSize,
                      color: selectedColor,
                      quantity,
                    })
                  }
                  className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-rose-600 text-rose-600 hover:bg-rose-50 font-bold text-sm transition-colors disabled:opacity-40 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() =>
                    orderNow(activeProduct, {
                      size: selectedSize,
                      color: selectedColor,
                      quantity,
                    })
                  }
                  className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-md shadow-rose-200 transition-colors disabled:opacity-40 cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>Order Now</span>
                </button>
              </div>

              {/* Delivery & Trust note */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-rose-50/70 border border-rose-100 rounded-2xl p-3 text-slate-700">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>
                    Dhaka ৳{settings.deliveryChargeInsideDhaka} • Outside ৳
                    {settings.deliveryChargeOutsideDhaka}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Free delivery over {formatBDT(settings.freeDeliveryThreshold)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Customer Reviews ({activeProduct.reviewCount})
                </h3>
                <p className="text-xs text-slate-500">
                  Verified shoppers across Bangladesh
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewForm((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Write Review</span>
              </button>
            </div>

            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                className="mb-5 p-4 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Your Name"
                    className="px-3 py-2 rounded-xl bg-white border border-rose-200 text-sm focus:outline-none focus:border-rose-500"
                  />
                  <input
                    type="text"
                    value={reviewLocation}
                    onChange={(e) => setReviewLocation(e.target.value)}
                    placeholder="City / Area (e.g. Dhaka)"
                    className="px-3 py-2 rounded-xl bg-white border border-rose-200 text-sm focus:outline-none focus:border-rose-500"
                  />
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="px-3 py-2 rounded-xl bg-white border border-rose-200 text-sm focus:outline-none focus:border-rose-500"
                  >
                    <option value={5}>5 Stars — Excellent</option>
                    <option value={4}>4 Stars — Very Good</option>
                    <option value={3}>3 Stars — Average</option>
                    <option value={2}>2 Stars — Poor</option>
                    <option value={1}>1 Star — Bad</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={2}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience with fabric, shade, or delivery..."
                  className="w-full px-3 py-2 rounded-xl bg-white border border-rose-200 text-sm focus:outline-none focus:border-rose-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewForm(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200/60 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}

            {activeProduct.reviews?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProduct.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-900">
                        {rev.author}{' '}
                        <span className="font-normal text-slate-500">• {rev.location}</span>
                      </span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3 h-3 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                    <span className="block mt-1.5 text-[10px] text-slate-400">{rev.date}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">
                No written reviews yet. Be the first to review this product!
              </p>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-8 pt-6 border-t border-slate-100">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
                You May Also Like
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
