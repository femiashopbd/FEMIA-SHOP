import React, { useMemo, useState } from 'react';
import {
  X,
  Search,
  PackageCheck,
  Clock,
  CheckCircle2,
  Truck,
  Package,
  XCircle,
  FileText,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, formatDateTime, normalizeBDPhone } from '../../utils/formatters';

const STATUS_STEPS = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

export default function TrackOrderModal() {
  const {
    isTrackOrderOpen,
    setIsTrackOrderOpen,
    orders,
    setActiveInvoiceOrder,
  } = useStore();

  const [query, setQuery] = useState('');

  const matchedOrders = useMemo(() => {
    const clean = query.trim();
    if (!clean) return [];
    const upper = clean.toUpperCase();
    const normPhone = normalizeBDPhone(clean);
    return orders.filter((o) => {
      const matchId = o.id.toUpperCase().includes(upper);
      const matchPhone =
        normPhone.length >= 4 && normalizeBDPhone(o.phone).includes(normPhone);
      return matchId || matchPhone;
    });
  }, [orders, query]);

  if (!isTrackOrderOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={() => setIsTrackOrderOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Track Order"
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-2xl max-h-[90vh] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-y-auto animate-slide-up"
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-rose-100 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-rose-600" />
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Track Your Order
              </h2>
              <p className="text-[11px] text-slate-500">
                Enter your Order ID (e.g. FS-84920) or Mobile Number
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsTrackOrderOpen(false)}
            className="w-8 h-8 rounded-full bg-rose-50 text-slate-600 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Search Input */}
          <div className="flex items-center gap-2 bg-rose-50/70 border border-rose-200 rounded-2xl px-4 py-2.5 focus-within:bg-white focus-within:border-rose-500">
            <Search className="w-4 h-4 text-rose-500 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID (FS-84920) or Phone (01712345678)..."
              className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Demo Chips */}
          {orders.length > 0 && !query && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Recent orders:</span>
              {orders.slice(0, 3).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setQuery(o.id)}
                  className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-mono font-bold hover:bg-rose-100 cursor-pointer"
                >
                  {o.id}
                </button>
              ))}
            </div>
          )}

          {/* Results */}
          {query.trim() && matchedOrders.length === 0 && (
            <div className="text-center py-10 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-sm font-bold text-slate-800">No order found</p>
              <p className="text-xs text-slate-500 mt-1">
                Double-check your Order ID (e.g. FS-84920) or 11-digit mobile number.
              </p>
            </div>
          )}

          <div className="space-y-4">
            {matchedOrders.map((order) => {
              const isCancelled = order.status === 'Cancelled';
              const stepIdx = STATUS_STEPS.indexOf(order.status);

              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-rose-200/80 bg-white p-4 sm:p-5 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-extrabold text-rose-600">
                          {order.id}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            isCancelled
                              ? 'bg-red-100 text-red-700'
                              : order.status === 'Delivered'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Placed on {formatDateTime(order.createdAt)} • {order.customerName}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsTrackOrderOpen(false);
                        setActiveInvoiceOrder(order);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" /> View Invoice
                    </button>
                  </div>

                  {/* Live Status Stepper */}
                  {isCancelled ? (
                    <div className="flex items-center gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span>This order has been cancelled. Contact support for help.</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-4 gap-2 pt-1">
                      {STATUS_STEPS.map((step, idx) => {
                        const completed = idx <= stepIdx;
                        const Icon =
                          idx === 0
                            ? Clock
                            : idx === 1
                            ? CheckCircle2
                            : idx === 2
                            ? Truck
                            : Package;
                        return (
                          <div key={step} className="flex flex-col items-center text-center">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                                completed
                                  ? 'bg-rose-600 border-rose-600 text-white shadow-sm shadow-rose-200'
                                  : 'bg-slate-50 border-slate-200 text-slate-400'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <span
                              className={`text-[11px] font-bold mt-1.5 ${
                                completed ? 'text-rose-700' : 'text-slate-400'
                              }`}
                            >
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Summary */}
                  <div className="bg-slate-50 rounded-xl p-3 text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Items ({order.items.length})</span>
                      <span className="font-bold text-slate-900">
                        {formatBDT(order.total)} ({order.paymentMethod})
                      </span>
                    </div>
                    <p className="text-slate-600 truncate">Ship to: {order.address}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
