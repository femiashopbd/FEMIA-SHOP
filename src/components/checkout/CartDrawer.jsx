import React from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Truck,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT } from '../../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    cart,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    settings,
  } = useStore();

  if (!isCartOpen) return null;

  const freeThreshold = Number(settings.freeDeliveryThreshold || 2000);
  const amountRemaining = Math.max(0, freeThreshold - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / freeThreshold) * 100));

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex justify-end animate-fade-in"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-right"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-rose-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Your Shopping Cart
              </h2>
              <p className="text-[11px] text-slate-500">{cartCount} item(s) selected</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="p-1.5 rounded-full hover:bg-rose-50 text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        {cart.length > 0 && (
          <div className="px-5 py-3 bg-rose-50/80 border-b border-rose-100">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 mb-1.5">
              <Truck className="w-4 h-4 text-rose-600 shrink-0" />
              {amountRemaining > 0 ? (
                <span>
                  Add <strong className="text-rose-600">{formatBDT(amountRemaining)}</strong>{' '}
                  more for <strong>FREE Delivery!</strong>
                </span>
              ) : (
                <span className="text-emerald-700 inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Yay! You unlocked{' '}
                  <strong>FREE Delivery</strong> all over BD!
                </span>
              )}
            </div>
            <div className="w-full h-2 rounded-full bg-rose-200/70 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  amountRemaining === 0
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-rose-600 to-amber-500'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-300 flex items-center justify-center mx-auto mb-3">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Your cart is empty</h3>
              <p className="text-xs text-slate-500 mt-1 mb-5">
                Explore our latest 3-piece suits, sarees, and beauty essentials!
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-3 p-3 rounded-2xl border border-rose-100 bg-white shadow-2xs"
              >
                <img
                  src={item.image || FALLBACK_PRODUCT_IMAGE}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                  }}
                  className="w-18 h-20 rounded-xl object-cover shrink-0 border border-slate-100"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label="Remove item"
                        className="text-slate-400 hover:text-red-600 p-0.5 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Size: <span className="font-semibold text-slate-700">{item.size}</span> •{' '}
                      Shade: <span className="font-semibold text-slate-700">{item.color}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-extrabold text-rose-600">
                      {formatBDT(item.price * item.quantity)}
                    </span>

                    <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.cartKey, -1)}
                        aria-label="Decrease quantity"
                        className="p-1.5 text-slate-600 hover:text-rose-600 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.cartKey, 1)}
                        aria-label="Increase quantity"
                        className="p-1.5 text-slate-600 hover:text-rose-600 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout Trigger */}
        {cart.length > 0 && (
          <div className="border-t border-rose-100 p-5 bg-rose-50/40 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-600">Subtotal</span>
              <span className="text-lg font-extrabold text-slate-900">
                {formatBDT(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Delivery charge (Dhaka ৳{settings.deliveryChargeInsideDhaka} / Outside ৳
              {settings.deliveryChargeOutsideDhaka}) calculated at checkout.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-lg shadow-rose-200 transition-all active:scale-[0.99] cursor-pointer"
            >
              <span>Proceed to 1-Page Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
