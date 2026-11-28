import React from 'react';
import { Truck, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function AnnouncementBar() {
  const { settings } = useStore();

  return (
    <div className="bg-gradient-to-r from-rose-700 via-rose-600 to-amber-600 text-white text-xs sm:text-sm font-medium py-2 px-3">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
        <Truck className="w-4 h-4 shrink-0 text-amber-200 hidden sm:inline" />
        <p className="tracking-wide leading-tight">{settings.announcementText}</p>
        <ShieldCheck className="w-4 h-4 shrink-0 text-amber-200 hidden md:inline" />
      </div>
    </div>
  );
}
