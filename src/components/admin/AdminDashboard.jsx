import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Boxes,
  Settings,
  ArrowLeft,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import AdminOverviewTab from './AdminOverviewTab';
import AdminOrdersTab from './AdminOrdersTab';
import AdminCatalogTab from './AdminCatalogTab';
import AdminSettingsTab from './AdminSettingsTab';

const TABS = [
  { id: 'overview', label: 'Analytics', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'catalog', label: 'Products & Categories', icon: Boxes },
  { id: 'settings', label: 'Store Settings', icon: Settings },
];

export default function AdminDashboard() {
  const { navigateTo, setIsAdminAuthenticated, orders, showToast } = useStore();
  const [activeTab, setActiveTab] = useState('overview');

  const pendingCount = orders.filter((o) => o.status === 'Pending').length;

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    showToast('Admin dashboard locked', 'info');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-10">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight">
                FEMIA SHOP — Admin Dashboard
              </h1>
              <p className="text-[11px] text-slate-400">
                Real-time Store, Orders & Inventory Control
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> View Storefront
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Lock
            </button>
          </div>
        </div>

        {/* Sub-Nav Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar border-t border-slate-800/80">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'border-rose-500 text-white'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === 'orders' && pendingCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Tab Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'overview' && <AdminOverviewTab onNavigateTab={setActiveTab} />}
        {activeTab === 'orders' && <AdminOrdersTab />}
        {activeTab === 'catalog' && <AdminCatalogTab />}
        {activeTab === 'settings' && <AdminSettingsTab />}
      </main>
    </div>
  );
}
