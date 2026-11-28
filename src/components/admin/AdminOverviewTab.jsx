import React, { useMemo } from 'react';
import {
  TrendingUp,
  ShoppingBag,
  Clock,
  AlertTriangle,
  ArrowRight,
  Package,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, formatDateTime } from '../../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';

export default function AdminOverviewTab({ onNavigateTab }) {
  const { orders, products, settings, updateProduct } = useStore();

  const stats = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = validOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
    const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
    const lowStockProducts = products.filter(
      (p) => Number(p.stock || 0) <= Number(settings.lowStockThreshold || 6)
    );
    return {
      totalRevenue,
      totalOrders: orders.length,
      pendingOrders,
      lowStockProducts,
    };
  }, [orders, products, settings.lowStockThreshold]);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-rose-100 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Revenue</span>
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {formatBDT(stats.totalRevenue)}
          </p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">
            Excludes cancelled orders
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-rose-100 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Total Orders</span>
            <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {stats.totalOrders}
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('orders')}
            className="text-[11px] text-rose-600 font-bold mt-1 inline-flex items-center gap-1 hover:underline cursor-pointer"
          >
            Manage orders <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-rose-100 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Pending Orders</span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {stats.pendingOrders}
          </p>
          <p className="text-[11px] text-amber-700 font-medium mt-1">
            Awaiting confirmation
          </p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-rose-100 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500">Low Stock Alerts</span>
            <div className="w-8 h-8 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {stats.lowStockProducts.length}
          </p>
          <p className="text-[11px] text-red-600 font-medium mt-1">
            Stock ≤ {settings.lowStockThreshold || 6} units
          </p>
        </div>
      </div>

      {/* Low Stock Alerts & Recent Orders Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Low Stock Alerts */}
        <div className="rounded-2xl bg-white border border-rose-100 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Low Stock Alerts
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('catalog')}
              className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
            >
              View Inventory
            </button>
          </div>

          {stats.lowStockProducts.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              All products have healthy stock levels!
            </div>
          ) : (
            <div className="space-y-2.5">
              {stats.lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/70"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={p.image || FALLBACK_PRODUCT_IMAGE}
                      alt={p.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                      }}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{p.name}</p>
                      <p className="text-[11px] font-semibold text-red-600">
                        Only {p.stock} left in stock
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateProduct(p.id, { stock: Number(p.stock) + 10 })}
                    className="shrink-0 px-2.5 py-1.5 rounded-lg bg-white border border-amber-300 hover:bg-amber-100 text-amber-800 text-[11px] font-bold cursor-pointer"
                  >
                    +10 Stock
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className="rounded-2xl bg-white border border-rose-100 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-rose-600" />
              Latest Customer Orders
            </h3>
            <button
              type="button"
              onClick={() => onNavigateTab('orders')}
              className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
            >
              See All
            </button>
          </div>

          <div className="space-y-2.5">
            {orders.slice(0, 5).map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-rose-600">
                      {order.id}
                    </span>
                    <span className="text-xs font-bold text-slate-800 truncate">
                      {order.customerName}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {formatDateTime(order.createdAt)} • {order.paymentMethod}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-extrabold text-slate-900">
                    {formatBDT(order.total)}
                  </p>
                  <span className="inline-block px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
