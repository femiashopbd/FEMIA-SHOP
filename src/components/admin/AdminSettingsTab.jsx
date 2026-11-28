import React, { useState } from 'react';
import { Save, RotateCcw, Smartphone, Truck, Lock, Megaphone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function AdminSettingsTab() {
  const { settings, updateSettings, resetDemoData } = useStore();
  const [form, setForm] = useState({ ...settings });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      deliveryChargeInsideDhaka: Number(form.deliveryChargeInsideDhaka || 0),
      deliveryChargeOutsideDhaka: Number(form.deliveryChargeOutsideDhaka || 0),
      freeDeliveryThreshold: Number(form.freeDeliveryThreshold || 2000),
      lowStockThreshold: Number(form.lowStockThreshold || 6),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-4xl">
      {/* Mobile Banking Numbers */}
      <div className="bg-white rounded-2xl border border-rose-100 p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-rose-600" />
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Bangladesh Mobile Banking Accounts
          </h3>
        </div>
        <p className="text-xs text-slate-500 -mt-2">
          These numbers are automatically displayed to customers at checkout.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#E2136E] mb-1">
              bKash Number
            </label>
            <input
              type="text"
              required
              value={form.bkashNumber}
              onChange={(e) => setForm({ ...form, bkashNumber: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-rose-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#F6921E] mb-1">
              Nagad Number
            </label>
            <input
              type="text"
              required
              value={form.nagadNumber}
              onChange={(e) => setForm({ ...form, nagadNumber: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-rose-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#8C3494] mb-1">
              Rocket Number
            </label>
            <input
              type="text"
              required
              value={form.rocketNumber}
              onChange={(e) => setForm({ ...form, rocketNumber: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-rose-500"
            />
          </div>
        </div>
      </div>

      {/* Delivery & Stock Thresholds */}
      <div className="bg-white rounded-2xl border border-rose-100 p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-rose-600" />
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Delivery Charges & Inventory Alerts
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Inside Dhaka (৳)
            </label>
            <input
              type="number"
              required
              min={0}
              value={form.deliveryChargeInsideDhaka}
              onChange={(e) =>
                setForm({ ...form, deliveryChargeInsideDhaka: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Outside Dhaka (৳)
            </label>
            <input
              type="number"
              required
              min={0}
              value={form.deliveryChargeOutsideDhaka}
              onChange={(e) =>
                setForm({ ...form, deliveryChargeOutsideDhaka: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Free Delivery Above (৳)
            </label>
            <input
              type="number"
              required
              min={0}
              value={form.freeDeliveryThreshold}
              onChange={(e) =>
                setForm({ ...form, freeDeliveryThreshold: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Low Stock Alert ≤
            </label>
            <input
              type="number"
              required
              min={1}
              value={form.lowStockThreshold}
              onChange={(e) => setForm({ ...form, lowStockThreshold: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
            />
          </div>
        </div>
      </div>

      {/* Storefront Announcement & Admin PIN */}
      <div className="bg-white rounded-2xl border border-rose-100 p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Megaphone className="w-4 h-4 text-rose-600" />
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Announcement Bar, Contact & Security
          </h3>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Top Announcement Bar Text
            </label>
            <input
              type="text"
              required
              value={form.announcementText}
              onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Support Hotline
              </label>
              <input
                type="text"
                value={form.supportPhone}
                onChange={(e) => setForm({ ...form, supportPhone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Support Email
              </label>
              <input
                type="email"
                value={form.supportEmail}
                onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 mb-1">
                <Lock className="w-3.5 h-3.5 text-rose-600" /> Admin PIN
              </label>
              <input
                type="text"
                required
                value={form.adminPin}
                onChange={(e) => setForm({ ...form, adminPin: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Reset Demo Data
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-md shadow-rose-200 cursor-pointer"
        >
          <Save className="w-4 h-4" /> Save Store Settings
        </button>
      </div>
    </form>
  );
}
