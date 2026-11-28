import React from 'react';
import {
  X,
  CheckCircle2,
  Printer,
  Download,
  PackageSearch,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, formatDateTime } from '../../utils/formatters';

export default function OrderInvoiceModal() {
  const {
    activeInvoiceOrder,
    setActiveInvoiceOrder,
    setIsTrackOrderOpen,
    settings,
  } = useStore();

  if (!activeInvoiceOrder) return null;

  const order = activeInvoiceOrder;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadReceipt = () => {
    const itemLines = order.items
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.name} (${i.size}, ${i.color}) x${i.quantity} = ${formatBDT(
            i.price * i.quantity
          )}`
      )
      .join('\n');

    const receiptText = `========================================
${settings.brandName} - OFFICIAL ORDER RECEIPT
========================================
Order ID: ${order.id}
Date: ${formatDateTime(order.createdAt)}
Status: ${order.status}

Customer: ${order.customerName}
Phone: ${order.phone}
Address: ${order.address}
Zone: ${order.zone === 'inside_dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'}

Payment Method: ${order.paymentMethod}
${
  order.paymentMethod !== 'COD'
    ? `Sender Number: ${order.senderMobile}\nTrxID: ${order.trxId}\n`
    : ''
}
----------------------------------------
ITEMS ORDERED:
${itemLines}
----------------------------------------
Subtotal: ${formatBDT(order.subtotal)}
Delivery Fee: ${order.deliveryCharge === 0 ? 'FREE' : formatBDT(order.deliveryCharge)}
TOTAL PAYABLE: ${formatBDT(order.total)}
========================================
Thank you for shopping with ${settings.brandName}!
Support: ${settings.supportPhone}
`;

    const blob = new Blob([receiptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${order.id}-invoice.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fade-in"
      onClick={() => setActiveInvoiceOrder(null)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Order Receipt ${order.id}`}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-xl max-h-[92vh] rounded-3xl shadow-2xl overflow-y-auto animate-slide-up"
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-rose-100 px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>Order Confirmed!</span>
          </div>
          <button
            type="button"
            onClick={() => setActiveInvoiceOrder(null)}
            className="w-8 h-8 rounded-full bg-rose-50 text-slate-600 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Printable Invoice Body */}
        <div id="printable-invoice" className="p-5 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-dashed border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-rose-600 text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-serif text-lg font-bold text-slate-900">
                  {settings.brandName}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">{settings.storeAddress}</p>
              <p className="text-[11px] text-slate-500">Hotline: {settings.supportPhone}</p>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                Invoice / Order ID
              </span>
              <p className="text-lg font-mono font-extrabold text-rose-600">{order.id}</p>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                {order.status}
              </span>
            </div>
          </div>

          {/* Customer & Payment Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-rose-50/40 border border-rose-100 rounded-2xl p-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Billed To</span>
              <p className="font-bold text-slate-900">{order.customerName}</p>
              <p className="text-slate-600">{order.phone}</p>
              <p className="text-slate-600 leading-relaxed">{order.address}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">
                Order & Payment
              </span>
              <p className="text-slate-600">
                Date: <strong className="text-slate-900">{formatDateTime(order.createdAt)}</strong>
              </p>
              <p className="text-slate-600">
                Method: <strong className="text-slate-900">{order.paymentMethod}</strong>
              </p>
              {order.paymentMethod !== 'COD' && (
                <>
                  <p className="text-slate-600">
                    Sender: <strong className="text-slate-900">{order.senderMobile}</strong>
                  </p>
                  <p className="text-slate-600">
                    TrxID:{' '}
                    <strong className="font-mono text-rose-600">{order.trxId}</strong>
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Itemized Table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2.5 px-3 font-bold">Item</th>
                  <th className="py-2.5 px-3 font-bold text-center">Qty</th>
                  <th className="py-2.5 px-3 font-bold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {order.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 px-3">
                      <p className="font-semibold text-slate-900">{item.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {item.size} • {item.color}
                      </p>
                    </td>
                    <td className="py-2.5 px-3 text-center font-semibold">{item.quantity}</td>
                    <td className="py-2.5 px-3 text-right font-bold text-slate-900">
                      {formatBDT(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="space-y-1.5 text-xs sm:text-sm pt-1">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatBDT(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>
                Delivery ({order.zone === 'inside_dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'})
              </span>
              <span className="font-semibold text-slate-900">
                {order.deliveryCharge === 0 ? 'FREE' : formatBDT(order.deliveryCharge)}
              </span>
            </div>
            <div className="flex justify-between items-center border-t border-slate-200 pt-2.5 text-base font-extrabold text-slate-900">
              <span>Total</span>
              <span className="text-rose-600 text-lg">{formatBDT(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="no-print px-5 pb-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print Invoice
          </button>
          <button
            type="button"
            onClick={handleDownloadReceipt}
            className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" /> Download Receipt
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveInvoiceOrder(null);
              setIsTrackOrderOpen(true);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
          >
            <PackageSearch className="w-4 h-4" /> Track Order
          </button>
        </div>
      </div>
    </div>
  );
}
