/**
 * FEMIA SHOP — Modular API Service Layer
 *
 * Currently backed by localStorage for zero-backend instant interactivity.
 * Every method is structured cleanly so you can swap localStorage calls with
 * Supabase (`supabase.from(...)`) or Firebase (`firestore`) without touching UI components.
 */

import {
  INITIAL_CATEGORIES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
} from '../data/seedData';
import { generateOrderId, normalizeBDPhone, slugify } from '../utils/formatters';

const STORAGE_KEYS = {
  PRODUCTS: 'femia_products_v1',
  CATEGORIES: 'femia_categories_v1',
  ORDERS: 'femia_orders_v1',
  SETTINGS: 'femia_settings_v1',
  CART: 'femia_cart_v1',
  WISHLIST: 'femia_wishlist_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return structuredClone(fallback);
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error(`[apiService] Failed reading ${key}:`, err);
    return structuredClone(fallback);
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`[apiService] Failed writing ${key}:`, err);
  }
}

export const apiService = {
  // ---------------- STORE SETTINGS ----------------
  getSettings() {
    return readStorage(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
  },

  saveSettings(nextSettings) {
    const merged = { ...INITIAL_SETTINGS, ...nextSettings };
    writeStorage(STORAGE_KEYS.SETTINGS, merged);
    return merged;
  },

  // ---------------- CATEGORIES ----------------
  getCategories() {
    return readStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  },

  saveCategories(categories) {
    writeStorage(STORAGE_KEYS.CATEGORIES, categories);
    return categories;
  },

  addCategory({ name, icon = '🛍️', subCategories = [] }) {
    const categories = this.getCategories();
    const baseSlug = slugify(name) || `cat-${Date.now()}`;
    let slug = baseSlug;
    let counter = 1;
    while (categories.some((c) => c.slug === slug)) {
      slug = `${baseSlug}-${counter++}`;
    }

    const newCat = {
      id: `cat-${Date.now()}`,
      name: name.trim(),
      slug,
      icon: icon || '🛍️',
      subCategories: Array.isArray(subCategories)
        ? subCategories.filter(Boolean)
        : String(subCategories || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
    };
    const next = [...categories, newCat];
    this.saveCategories(next);
    return { categories: next, created: newCat };
  },

  deleteCategory(categoryId) {
    const categories = this.getCategories().filter((c) => c.id !== categoryId);
    this.saveCategories(categories);
    return categories;
  },

  // ---------------- PRODUCTS ----------------
  getProducts() {
    return readStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  },

  saveProducts(products) {
    writeStorage(STORAGE_KEYS.PRODUCTS, products);
    return products;
  },

  addProduct(productPayload) {
    const products = this.getProducts();
    const newProduct = {
      ...productPayload,
      id: `prod-${Date.now()}`,
      soldCount: Number(productPayload.soldCount || 0),
      rating: Number(productPayload.rating || 4.8),
      reviewCount: Number(productPayload.reviewCount || 0),
      reviews: productPayload.reviews || [],
      createdAt: new Date().toISOString(),
    };
    const next = [newProduct, ...products];
    this.saveProducts(next);
    return { products: next, created: newProduct };
  },

  updateProduct(productId, updates) {
    const products = this.getProducts().map((p) =>
      p.id === productId ? { ...p, ...updates } : p
    );
    this.saveProducts(products);
    return products;
  },

  deleteProduct(productId) {
    const products = this.getProducts().filter((p) => p.id !== productId);
    this.saveProducts(products);
    return products;
  },

  addProductReview(productId, review) {
    const products = this.getProducts();
    const updated = products.map((p) => {
      if (p.id !== productId) return p;
      const newReview = {
        id: `rev-${Date.now()}`,
        author: review.author.trim(),
        location: review.location?.trim() || 'Bangladesh',
        rating: Number(review.rating || 5),
        comment: review.comment.trim(),
        date: new Date().toISOString().slice(0, 10),
      };
      const reviews = [newReview, ...(p.reviews || [])];
      const totalCount = (p.reviewCount || 0) + 1;
      const newRating = Number(
        (
          ((p.rating || 5) * (p.reviewCount || 0) + newReview.rating) /
          totalCount
        ).toFixed(1)
      );
      return {
        ...p,
        reviews,
        reviewCount: totalCount,
        rating: newRating,
      };
    });
    this.saveProducts(updated);
    return updated;
  },

  // ---------------- ORDERS ----------------
  getOrders() {
    return readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  },

  saveOrders(orders) {
    writeStorage(STORAGE_KEYS.ORDERS, orders);
    return orders;
  },

  createOrder(orderInput) {
    const orders = this.getOrders();
    let orderId = generateOrderId();
    while (orders.some((o) => o.id === orderId)) {
      orderId = generateOrderId();
    }

    const newOrder = {
      id: orderId,
      customerName: orderInput.customerName.trim(),
      phone: normalizeBDPhone(orderInput.phone),
      address: orderInput.address.trim(),
      note: (orderInput.note || '').trim(),
      zone: orderInput.zone,
      deliveryCharge: Number(orderInput.deliveryCharge || 0),
      paymentMethod: orderInput.paymentMethod,
      senderMobile: orderInput.senderMobile
        ? normalizeBDPhone(orderInput.senderMobile)
        : '',
      trxId: (orderInput.trxId || '').trim().toUpperCase(),
      items: orderInput.items,
      subtotal: Number(orderInput.subtotal || 0),
      total: Number(orderInput.total || 0),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    const nextOrders = [newOrder, ...orders];
    this.saveOrders(nextOrders);

    // Decrement stock & increment soldCount for purchased products
    const products = this.getProducts();
    const updatedProducts = products.map((product) => {
      const orderedQty = newOrder.items
        .filter((item) => item.productId === product.id)
        .reduce((sum, item) => sum + item.quantity, 0);
      if (!orderedQty) return product;
      return {
        ...product,
        stock: Math.max(0, Number(product.stock || 0) - orderedQty),
        soldCount: Number(product.soldCount || 0) + orderedQty,
      };
    });
    this.saveProducts(updatedProducts);

    return { order: newOrder, orders: nextOrders, products: updatedProducts };
  },

  updateOrderStatus(orderId, status) {
    const orders = this.getOrders().map((o) =>
      o.id === orderId ? { ...o, status } : o
    );
    this.saveOrders(orders);
    return orders;
  },

  trackOrders(query) {
    const clean = String(query || '').trim();
    if (!clean) return [];
    const upper = clean.toUpperCase();
    const normalizedPhone = normalizeBDPhone(clean);
    const orders = this.getOrders();

    return orders.filter((order) => {
      const matchId = order.id.toUpperCase() === upper || order.id.toUpperCase().includes(upper);
      const matchPhone =
        normalizedPhone.length >= 6 &&
        normalizeBDPhone(order.phone).includes(normalizedPhone);
      return matchId || matchPhone;
    });
  },

  // ---------------- CART & WISHLIST ----------------
  getCart() {
    return readStorage(STORAGE_KEYS.CART, []);
  },

  saveCart(cart) {
    writeStorage(STORAGE_KEYS.CART, cart);
    return cart;
  },

  getWishlist() {
    return readStorage(STORAGE_KEYS.WISHLIST, []);
  },

  saveWishlist(wishlist) {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlist);
    return wishlist;
  },

  // ---------------- RESET DEMO DATA ----------------
  resetAllDemoData() {
    writeStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    writeStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    writeStorage(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
    writeStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    return {
      products: INITIAL_PRODUCTS,
      categories: INITIAL_CATEGORIES,
      settings: INITIAL_SETTINGS,
      orders: INITIAL_ORDERS,
    };
  },
};
