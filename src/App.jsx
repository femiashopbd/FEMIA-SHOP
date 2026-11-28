import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import ToastContainer from './components/common/ToastContainer';
import AnnouncementBar from './components/layout/AnnouncementBar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileBottomNav from './components/layout/MobileBottomNav';
import HeroSlider from './components/storefront/HeroSlider';
import FlashSaleSection from './components/storefront/FlashSaleSection';
import CategoryCatalog from './components/storefront/CategoryCatalog';
import ProductDetailModal from './components/storefront/ProductDetailModal';
import WishlistModal from './components/storefront/WishlistModal';
import MobileCategoryDrawer from './components/storefront/MobileCategoryDrawer';
import CartDrawer from './components/checkout/CartDrawer';
import CheckoutModal from './components/checkout/CheckoutModal';
import OrderInvoiceModal from './components/checkout/OrderInvoiceModal';
import TrackOrderModal from './components/checkout/TrackOrderModal';
import AdminLoginPage from './components/admin/AdminLoginPage';
import AdminDashboard from './components/admin/AdminDashboard';

function AppContent() {
  const { isAdminRoute, isAdminAuthenticated } = useStore();

  if (isAdminRoute) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <ToastContainer />
        {isAdminAuthenticated ? <AdminDashboard /> : <AdminLoginPage />}
        <OrderInvoiceModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <ToastContainer />
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <HeroSlider />
        <FlashSaleSection />
        <CategoryCatalog />
      </main>
      <Footer />
      <MobileBottomNav />

      {/* Storefront Modals & Drawers */}
      <ProductDetailModal />
      <WishlistModal />
      <MobileCategoryDrawer />
      <CartDrawer />
      <CheckoutModal />
      <OrderInvoiceModal />
      <TrackOrderModal />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
