import React, { useMemo, useState } from 'react';
import {
  X,
  Truck,
  ShieldCheck,
  Copy,
  Check,
  Banknote,
  Smartphone,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, isValidBDPhone } from '../../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';

const PAYMENT_PROVIDERS = [
  {
    id: 'COD',
    label: 'Cash on Delivery',
    sub: 'Pay cash when rider delivers',
    badge: 'Recommended',
    accent: 'border-rose-500 bg-rose-50/70',
  },
  {
    id: 'bKash',
    label: 'bKash',
    sub: 'Send Money / Payment',
    color: '#E2136E',
    accent: 'border-[#E2136E] bg-pink-50/70',
  },
  {
    id: 'Nagad',
    label: 'Nagad',
    sub: 'Send Money / Payment',
    color: '#F6921E',
    accent: 'border-[#F6921E] bg-orange-50/70',
  },
  {
    id: 'Rocket',
    label: 'Rocket',
    sub: 'DBBL Mobile Banking',
    color: '#8C3494',
    accent: 'border-[#8C3494] bg-purple-50/70',
  },
];

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    settings,
    placeOrder,
    showToast,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [zone, setZone] = useState('inside_dhaka');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [senderMobile, setSenderMobile] = useState('');
  const [trxId, setTrxId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedNumber, setCopiedNumber] = useState(false);

  const isFreeDelivery = cartSubtotal >= Number(settings.freeDeliveryThreshold || 2000);

  const deliveryCharge = useMemo(() => {
    if (cart.length === 0) return 0;
    if (isFreeDelivery) return 0;
    return zone === 'inside_dhaka'
      ? Number(settings.deliveryChargeInsideDhaka || 70)
      : Number(settings.deliveryChargeOutsideDhaka || 130);
  }, [cart.length, isFreeDelivery, zone, settings]);

  const totalPayable = cartSubtotal + deliveryCharge;

  const activeMerchantNumber = useMemo(() => {
    if (paymentMethod === 'bKash') return settings.bkashNumber;
    if (paymentMethod === 'Nagad') return settings.nagadNumber;
    if (paymentMethod === 'Rocket') return settings.rocketNumber;
    return '';
  }, [paymentMethod, settings]);

  if (!isCheckoutOpen) return null;

  const copyMerchantNumber = () => {
    if (!activeMerchantNumber) return;
    navigator.clipboard?.writeText(activeMerchantNumber);
    setCopiedNumber(true);
    showToast(`${paymentMethod} number copied!`);
    window.setTimeout(() => setCopiedNumber(false), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (cart.length === 0) {
      setErrorMsg('Your cart is empty.');
      return;
    }
    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!isValidBDPhone(phone)) {
      setErrorMsg('Please enter a valid 11-digit Bangladesh mobile number (e.g. 017XXXXXXXX).');
      return;
    }
    if (address.trim().length < 8) {
      setErrorMsg('Please enter your full delivery address (House, Road, Area, District).');
      return;
    }

    if (paymentMethod !== 'COD') {
      if (!isValidBDPhone(senderMobile)) {
        setErrorMsg(`Please enter the 11-digit ${paymentMethod} sender mobile number.`);
        return;
      }
      if (trxId.trim().length < 5) {
        setErrorMsg(`Please enter your valid ${paymentMethod} Transaction ID (TrxID).`);
        return;
      }
    }

    placeOrder({
      customerName,
      phone,
      address,
      note,
      zone,
      deliveryCharge,
      paymentMethod,
      senderMobile: paymentMethod === 'COD' ? '' : senderMobile,
      trxId: paymentMethod === 'COD' ? '' : trxId,
      items: cart.map((c) => ({
        productId: c.productId,
        name: c.name,
        image: c.image,
        size: c.size,
        color: c.color,
        price: c.price,
        quantity: c.quantity,
      })),
      subtotal: cartSubtotal,
      total: totalPayable,
    });

    // Reset sensitive payment inputs for next order
    setSenderMobile('');
    setTrxId('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={() => setIsCheckoutOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="1-Page Fast Checkout"
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-4xl max-h-[94vh] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-y-auto animate-slide-up"
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-rose-100 px-5 py-3.5 flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              1-Page Express Checkout
            </h2>
            <p className="text-[11px] text-slate-500">
              No account needed • Order in 30 seconds
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCheckoutOpen(false)}
            aria-label="Close checkout"
            className="w-8 h-8 rounded-full bg-rose-50 hover:bg-rose-100 text-slate-700 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Customer Info, Delivery Zone & Payment */}
          <div className="lg:col-span-7 space-y-5">
            {errorMsg && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Step 1: Delivery Info */}
            <div className="p-4 rounded-2xl border border-rose-100 bg-rose-50/25 space-y-3.5">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-rose-600 text-white text-[11px] flex items-center justify-center">
                  1
                </span>
                Delivery Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Tasnim Akter"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number (BD) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House #, Road #, Area / Thana, District (e.g. House 12, Road 4, Dhanmondi, Dhaka)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Order Note (Optional)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Any special delivery instruction or gift note..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            {/* Step 2: Delivery Location Radio */}
            <div className="p-4 rounded-2xl border border-rose-100 bg-white space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-rose-600 text-white text-[11px] flex items-center justify-center">
                  2
                </span>
                Select Delivery Zone
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    zone === 'inside_dhaka'
                      ? 'border-rose-600 bg-rose-50/70'
                      : 'border-slate-200 hover:border-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="deliveryZone"
                      value="inside_dhaka"
                      checked={zone === 'inside_dhaka'}
                      onChange={() => setZone('inside_dhaka')}
                      className="accent-rose-600 w-4 h-4"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900">Inside Dhaka</p>
                      <p className="text-[11px] text-slate-500">24–48 hrs delivery</p>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-rose-600">
                    {isFreeDelivery ? 'FREE' : formatBDT(settings.deliveryChargeInsideDhaka)}
                  </span>
                </label>

                <label
                  className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    zone === 'outside_dhaka'
                      ? 'border-rose-600 bg-rose-50/70'
                      : 'border-slate-200 hover:border-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="deliveryZone"
                      value="outside_dhaka"
                      checked={zone === 'outside_dhaka'}
                      onChange={() => setZone('outside_dhaka')}
                      className="accent-rose-600 w-4 h-4"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900">Outside Dhaka</p>
                      <p className="text-[11px] text-slate-500">All 64 Districts (2–4 days)</p>
                    </div>
                  </div>
                  <span className="text-sm font-extrabold text-rose-600">
                    {isFreeDelivery ? 'FREE' : formatBDT(settings.deliveryChargeOutsideDhaka)}
                  </span>
                </label>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="p-4 rounded-2xl border border-rose-100 bg-white space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-rose-600 text-white text-[11px] flex items-center justify-center">
                  3
                </span>
                Payment Method
              </h3>

              <div className="grid grid-cols-2 gap-2.5">
                {PAYMENT_PROVIDERS.map((method) => {
                  const active = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                        active
                          ? method.accent
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="text-xs sm:text-sm font-extrabold"
                          style={method.color ? { color: method.color } : undefined}
                        >
                          {method.label}
                        </span>
                        {method.id === 'COD' ? (
                          <Banknote className="w-4 h-4 text-rose-600 shrink-0" />
                        ) : (
                          <Smartphone
                            className="w-4 h-4 shrink-0"
                            style={{ color: method.color }}
                          />
                        )}
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5">
                        {method.sub}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Manual Payment Instruction Box for bKash / Nagad / Rocket */}
              {paymentMethod !== 'COD' && (
                <div className="mt-3 p-4 rounded-2xl bg-slate-900 text-white space-y-3 animate-slide-up">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                        {paymentMethod} Send Money Instructions
                      </span>
                      <p className="text-xs text-slate-300 mt-1">
                        Send exactly{' '}
                        <strong className="text-white text-sm">
                          {formatBDT(totalPayable)}
                        </strong>{' '}
                        via {paymentMethod} &ldquo;Send Money&rdquo; to:
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15">
                    <div>
                      <span className="text-[10px] text-slate-300 block">
                        Personal / Merchant Number
                      </span>
                      <span className="font-mono text-base font-extrabold tracking-wider text-white">
                        {activeMerchantNumber}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={copyMerchantNumber}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white cursor-pointer"
                    >
                      {copiedNumber ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                        Sender {paymentMethod} Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={senderMobile}
                        onChange={(e) => setSenderMobile(e.target.value)}
                        placeholder="017XXXXXXXX"
                        className="w-full px-3 py-2 rounded-xl bg-white text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                        Transaction ID (TrxID) *
                      </label>
                      <input
                        type="text"
                        required
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        placeholder="e.g. BKA9X72LM4"
                        className="w-full px-3 py-2 rounded-xl bg-white text-slate-900 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 rounded-2xl border border-rose-200 bg-rose-50/50 p-4 sm:p-5 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900">
                Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} items)
              </h3>

              <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1">
                {cart.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-rose-100"
                  >
                    <img
                      src={item.image || FALLBACK_PRODUCT_IMAGE}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                      }}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {item.size} • {item.color} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-extrabold text-slate-900 shrink-0">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-rose-200/80 pt-3 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    {formatBDT(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-rose-600" /> Delivery Fee (
                    {zone === 'inside_dhaka' ? 'Dhaka' : 'Outside Dhaka'})
                  </span>
                  {isFreeDelivery ? (
                    <span className="font-bold text-emerald-600">FREE</span>
                  ) : (
                    <span className="font-semibold text-slate-900">
                      {formatBDT(deliveryCharge)}
                    </span>
                  )}
                </div>

                <div className="border-t border-rose-200/80 pt-2.5 flex justify-between items-center">
                  <span className="font-extrabold text-slate-900 text-base">
                    Total Payable
                  </span>
                  <span className="text-xl font-extrabold text-rose-600">
                    {formatBDT(totalPayable)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow-lg shadow-rose-200 transition-all active:scale-[0.99] cursor-pointer"
              >
                <span>Confirm Order • {formatBDT(totalPayable)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Secure Checkout • Instant Order Receipt</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
