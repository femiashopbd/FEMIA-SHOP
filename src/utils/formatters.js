/**
 * Currency & formatting helpers tailored for Bangladesh E-Commerce (BDT / ৳)
 */

export function formatBDT(amount) {
  const num = Number(amount || 0);
  return `৳${num.toLocaleString('en-BD')}`;
}

export function getDiscountPercent(originalPrice, discountPrice) {
  if (!originalPrice || !discountPrice || discountPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
}

export function getEffectivePrice(product) {
  if (!product) return 0;
  return product.discountPrice && product.discountPrice < product.price
    ? product.discountPrice
    : product.price;
}

export function formatDateTime(isoString) {
  if (!isoString) return '';
  try {
    return new Intl.DateTimeFormat('en-BD', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function normalizeBDPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.startsWith('880') && digits.length === 13) {
    return `0${digits.slice(3)}`;
  }
  return digits;
}

export function isValidBDPhone(phone) {
  const normalized = normalizeBDPhone(phone);
  return /^01[3-9]\d{8}$/.test(normalized);
}

export function generateOrderId() {
  const num = Math.floor(10000 + Math.random() * 90000);
  return `FS-${num}`;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}
