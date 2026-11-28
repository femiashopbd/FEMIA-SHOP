import React from 'react';
import {
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Truck,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function Footer() {
  const { settings, categories, selectCategory, setIsTrackOrderOpen } = useStore();

  const handleCategoryClick = (slug) => {
    selectCategory(slug);
    const catalog = document.getElementById('catalog-section');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 mt-14 pb-20 md:pb-8">
      {/* Trust Highlights Strip */}
      <div className="border-b border-slate-800 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Nationwide Express Delivery</h4>
              <p className="text-xs text-slate-400">
                Dhaka ৳{settings.deliveryChargeInsideDhaka} • Outside Dhaka ৳
                {settings.deliveryChargeOutsideDhaka}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">100% Authentic & QC Checked</h4>
              <p className="text-xs text-slate-400">
                Check product in front of delivery rider
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Easy 7-Day Return Policy</h4>
              <p className="text-xs text-slate-400">
                Hassle-free exchange on size or damaged items
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-serif text-lg font-bold text-white">
              FEMIA <span className="text-rose-400">SHOP</span>
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-400 mb-4">{settings.tagline}</p>
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md bg-slate-800 text-[11px] font-semibold text-white border border-slate-700">
              Cash on Delivery
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#E2136E]/20 text-[#ff6ea9] text-[11px] font-semibold border border-[#E2136E]/30">
              bKash
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#F6921E]/20 text-[#ffb35c] text-[11px] font-semibold border border-[#F6921E]/30">
              Nagad
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#8C3494]/25 text-[#d793df] text-[11px] font-semibold border border-[#8C3494]/40">
              Rocket
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white mb-3">Shop Categories</h4>
          <ul className="space-y-2 text-xs">
            {categories.map((cat) => (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => handleCategoryClick(cat.slug)}
                  className="hover:text-rose-400 transition-colors cursor-pointer"
                >
                  {cat.icon} {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white mb-3">Customer Care</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                type="button"
                onClick={() => setIsTrackOrderOpen(true)}
                className="hover:text-rose-400 transition-colors cursor-pointer"
              >
                Track Your Order
              </button>
            </li>
            <li className="text-slate-400">Inside Dhaka Delivery (24–48 hrs)</li>
            <li className="text-slate-400">Outside Dhaka Courier (2–4 days)</li>
            <li className="text-slate-400">Return & Refund Guarantee</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-white mb-3">Contact Us</h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li className="flex items-start gap-2">
              <Phone className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
              <span>{settings.supportPhone}</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
              <span>{settings.supportEmail}</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
              <span>{settings.storeAddress}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FEMIA SHOP Bangladesh. All rights reserved.</p>
          <p className="text-slate-500">Authentic Women&apos;s Fashion &amp; Beauty</p>
        </div>
      </div>
    </footer>
  );
}
