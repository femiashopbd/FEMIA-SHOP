import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiService } from '../services/apiService';
import { getEffectivePrice } from '../utils/formatters';

const StoreContext = createContext(null);
const ADMIN_ROUTE = '/femia-admin';
const ADMIN_SESSION_KEY = 'femia_admin_auth_v1';

function normalizePath(path) {
  const clean = String(path || '/').replace(/\/+$/, '');
  return clean || '/';
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => apiService.getProducts());
  const [categories, setCategories] = useState(() => apiService.getCategories());
  const [orders, setOrders] = useState(() => apiService.getOrders());
  const [settings, setSettings] = useState(() => apiService.getSettings());
  const [cart, setCart] = useState(() => apiService.getCart());
  const [wishlist, setWishlist] = useState(() => apiService.getWishlist());

  // URL Routing & Admin Session
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );
  const [isAdminAuthenticated, setIsAdminAuthenticatedState] = useState(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((path) => {
    const target = normalizePath(path);
    if (normalizePath(window.location.pathname) !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isAdminRoute = currentPath === ADMIN_ROUTE;
  const activeView = isAdminRoute ? 'admin' : 'store';

  const setActiveView = useCallback(
    (view) => {
      navigateTo(view === 'admin' ? ADMIN_ROUTE : '/');
    },
    [navigateTo]
  );

  const setIsAdminAuthenticated = useCallback((authed) => {
    setIsAdminAuthenticatedState(Boolean(authed));
    try {
      if (authed) {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [isMobileCategoryDrawerOpen, setIsMobileCategoryDrawerOpen] = useState(false);
  const [activeProductId, setActiveProductId] = useState(null);
  const [activeInvoiceOrder, setActiveInvoiceOrder] = useState(null);

  // Toasts
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Derived active product
  const activeProduct = useMemo(
    () => products.find((p) => p.id === activeProductId) || null,
    [products, activeProductId]
  );

  // Cart totals
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  // Cart Actions
  const addToCart = useCallback(
    (product, options = {}, openDrawer = true) => {
      if (!product || product.stock <= 0) {
        showToast('Sorry, this item is currently out of stock.', 'error');
        return;
      }

      const size = options.size || product.sizes?.[0] || 'Standard';
      const color = options.color || product.colors?.[0]?.name || 'Default';
      const qtyToAdd = Math.max(1, Number(options.quantity || 1));
      const cartKey = `${product.id}__${size}__${color}`;
      const unitPrice = getEffectivePrice(product);

      setCart((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartKey === cartKey);
        let next;
        if (existingIndex >= 0) {
          const currentQty = prev[existingIndex].quantity;
          const cappedQty = Math.min(product.stock, currentQty + qtyToAdd);
          next = prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: cappedQty, maxStock: product.stock, price: unitPrice }
              : item
          );
        } else {
          next = [
            ...prev,
            {
              cartKey,
              productId: product.id,
              name: product.name,
              image: product.image,
              size,
              color,
              price: unitPrice,
              originalPrice: product.price,
              quantity: Math.min(product.stock, qtyToAdd),
              maxStock: product.stock,
            },
          ];
        }
        apiService.saveCart(next);
        return next;
      });

      showToast(`Added "${product.name.slice(0, 28)}..." to cart`);
      if (openDrawer) {
        setIsCartOpen(true);
      }
    },
    [showToast]
  );

  const orderNow = useCallback(
    (product, options = {}) => {
      if (!product || product.stock <= 0) {
        showToast('Sorry, this item is currently out of stock.', 'error');
        return;
      }
      addToCart(product, options, false);
      setActiveProductId(null);
      setIsCartOpen(false);
      setIsCheckoutOpen(true);
    },
    [addToCart, showToast]
  );

  const updateCartQuantity = useCallback((cartKey, delta) => {
    setCart((prev) => {
      const next = prev
        .map((item) => {
          if (item.cartKey !== cartKey) return item;
          const nextQty = item.quantity + delta;
          if (nextQty <= 0) return null;
          return { ...item, quantity: Math.min(item.maxStock || 99, nextQty) };
        })
        .filter(Boolean);
      apiService.saveCart(next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback(
    (cartKey) => {
      setCart((prev) => {
        const next = prev.filter((item) => item.cartKey !== cartKey);
        apiService.saveCart(next);
        return next;
      });
      showToast('Item removed from cart', 'info');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    apiService.saveCart([]);
  }, []);

  // Wishlist Actions
  const toggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
        apiService.saveWishlist(next);
        showToast(exists ? 'Removed from wishlist' : 'Saved to your wishlist ❤️', exists ? 'info' : 'success');
        return next;
      });
    },
    [showToast]
  );

  // Order Placement
  const placeOrder = useCallback(
    (orderPayload) => {
      const { order, orders: nextOrders, products: nextProducts } = apiService.createOrder(orderPayload);
      setOrders(nextOrders);
      setProducts(nextProducts);
      setCart([]);
      apiService.saveCart([]);
      setIsCheckoutOpen(false);
      setActiveInvoiceOrder(order);
      showToast(`Order ${order.id} placed successfully!`, 'success');
      return order;
    },
    [showToast]
  );

  // Reviews
  const submitProductReview = useCallback(
    (productId, review) => {
      const updated = apiService.addProductReview(productId, review);
      setProducts(updated);
      showToast('Thank you for your review!');
    },
    [showToast]
  );

  // Admin Actions
  const verifyAdminPin = useCallback(
    (pin) => {
      if (String(pin).trim() === String(settings.adminPin || '1234')) {
        setIsAdminAuthenticated(true);
        navigateTo(ADMIN_ROUTE);
        showToast('Welcome to FEMIA SHOP Admin Dashboard');
        return true;
      }
      showToast('Incorrect PIN. Please try again.', 'error');
      return false;
    },
    [settings.adminPin, setIsAdminAuthenticated, navigateTo, showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, status) => {
      const next = apiService.updateOrderStatus(orderId, status);
      setOrders(next);
      showToast(`Order ${orderId} marked as ${status}`);
    },
    [showToast]
  );

  const addCategory = useCallback(
    (payload) => {
      const { categories: next, created } = apiService.addCategory(payload);
      setCategories(next);
      showToast(`Category "${created.name}" added`);
      return created;
    },
    [showToast]
  );

  const deleteCategory = useCallback(
    (categoryId) => {
      const next = apiService.deleteCategory(categoryId);
      setCategories(next);
      showToast('Category deleted', 'info');
    },
    [showToast]
  );

  const addProduct = useCallback(
    (payload) => {
      const { products: next, created } = apiService.addProduct(payload);
      setProducts(next);
      showToast(`Product "${created.name}" published`);
      return created;
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (productId, updates) => {
      const next = apiService.updateProduct(productId, updates);
      setProducts(next);
      showToast('Product updated');
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId) => {
      const next = apiService.deleteProduct(productId);
      setProducts(next);
      showToast('Product removed', 'info');
    },
    [showToast]
  );

  const updateSettings = useCallback(
    (nextSettings) => {
      const saved = apiService.saveSettings(nextSettings);
      setSettings(saved);
      showToast('Store settings saved successfully');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    const data = apiService.resetAllDemoData();
    setProducts(data.products);
    setCategories(data.categories);
    setSettings(data.settings);
    setOrders(data.orders);
    showToast('Store reset to default demo data', 'info');
  }, [showToast]);

  const selectCategory = useCallback((slug) => {
    setSelectedCategory(slug);
    setSelectedSubCategory('all');
  }, []);

  const value = {
    products,
    categories,
    orders,
    settings,
    cart,
    wishlist,
    cartCount,
    cartSubtotal,
    currentPath,
    isAdminRoute,
    navigateTo,
    activeView,
    setActiveView,
    isAdminAuthenticated,
    setIsAdminAuthenticated,
    selectedCategory,
    selectCategory,
    selectedSubCategory,
    setSelectedSubCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isTrackOrderOpen,
    setIsTrackOrderOpen,
    isMobileCategoryDrawerOpen,
    setIsMobileCategoryDrawerOpen,
    activeProduct,
    activeProductId,
    setActiveProductId,
    activeInvoiceOrder,
    setActiveInvoiceOrder,
    toasts,
    showToast,
    dismissToast,
    addToCart,
    orderNow,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    placeOrder,
    submitProductReview,
    verifyAdminPin,
    updateOrderStatus,
    addCategory,
    deleteCategory,
    addProduct,
    updateProduct,
    deleteProduct,
    updateSettings,
    resetDemoData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within a StoreProvider');
  return ctx;
}
