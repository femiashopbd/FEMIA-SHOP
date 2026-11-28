import React, { useMemo, useState } from 'react';
import { Search, FileText, Phone, MapPin, CreditCard } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, formatDateTime } from '../../utils/formatters';

const ORDER_STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrdersTab() {
  const { orders, updateOrderStatus, setActiveInvoiceOrder } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'All' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.phone.toLowerCase().includes(q) ||
        (o.trxId || '').toLowerCase().includes(q)
      );
    });
  }, [orders, search, statusFilter]);

  return (
    <div className="space-y-4">
      {/* Search & Status Filter */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between bg-white p-4 rounded-2xl border border-rose-100">
        <div className="flex items-center gap-2 bg-rose-50/70 border border-rose-200 rounded-xl px-3 py-2 flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Order ID, Name, Phone, or TrxID..."
            className="w-full bg-transparent text-xs sm:text-sm focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {['All', ...ORDER_STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                statusFilter === st
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-rose-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-rose-100 p-10 text-center text-sm text-slate-500">
          No orders match your filter.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-rose-100 p-4 sm:p-5 shadow-2xs space-y-3"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-sm sm:text-base font-extrabold text-rose-600">
                    {order.id}
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    {order.customerName}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {formatDateTime(order.createdAt)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-[11px] font-semibold text-slate-500">
                    Status:
                  </label>
                  <select
                    aria-label={`Order status for ${order.id}`}
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer focus:outline-none ${
                      order.status === 'Delivered'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : order.status === 'Cancelled'
                        ? 'bg-red-50 border-red-200 text-red-700'
                        : 'bg-amber-50 border-amber-200 text-amber-800'
                    }`}
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setActiveInvoiceOrder(order)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" /> Invoice
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {/* Customer & Address */}
                <div className="space-y-1 text-slate-600">
                  <p className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                    <Phone className="w-3.5 h-3.5 text-rose-600" /> {order.phone}
                  </p>
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <span>
                      {order.address} (
                      <strong>
                        {order.zone === 'inside_dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'}
                      </strong>
                      )
                    </span>
                  </p>
                  {order.note && (
                    <p className="text-[11px] italic text-amber-700">
                      Note: &ldquo;{order.note}&rdquo;
                    </p>
                  )}
                </div>

                {/* Payment Info */}
                <div className="space-y-1 bg-slate-50 rounded-xl p-3">
                  <p className="inline-flex items-center gap-1.5 font-bold text-slate-800">
                    <CreditCard className="w-3.5 h-3.5 text-rose-600" />
                    Payment: {order.paymentMethod}
                  </p>
                  {order.paymentMethod !== 'COD' ? (
                    <>
                      <p className="text-slate-600">
                        Sender: <strong className="text-slate-900">{order.senderMobile}</strong>
                      </p>
                      <p className="text-slate-600">
                        TrxID:{' '}
                        <strong className="font-mono text-rose-600">{order.trxId}</strong>
                      </p>
                    </>
                  ) : (
                    <p className="text-slate-500">Collect cash upon delivery</p>
                  )}
                  <p className="pt-1 font-extrabold text-sm text-rose-600">
                    Total: {formatBDT(order.total)}{' '}
                    <span className="text-[11px] font-normal text-slate-500">
                      (Deliv: {order.deliveryCharge === 0 ? 'FREE' : formatBDT(order.deliveryCharge)})
                    </span>
                  </p>
                </div>

                {/* Ordered Items */}
                <div className="space-y-1.5">
                  <span className="font-bold text-slate-800">
                    Ordered Items ({order.items.length})
                  </span>
                  <ul className="space-y-1">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="text-slate-600 flex justify-between gap-2">
                        <span className="truncate">
                          {item.quantity}× {item.name} ({item.size}, {item.color})
                        </span>
                        <span className="font-bold text-slate-900 shrink-0">
                          {formatBDT(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
