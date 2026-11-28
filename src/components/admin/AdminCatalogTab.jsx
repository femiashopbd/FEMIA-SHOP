import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Zap,
  FolderPlus,
  X,
  Check,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatBDT, getEffectivePrice } from '../../utils/formatters';
import { FALLBACK_PRODUCT_IMAGE } from '../../data/seedData';

const EMPTY_PRODUCT_FORM = {
  name: '',
  category: '',
  subCategory: '',
  price: '',
  discountPrice: '',
  stock: 10,
  sizesText: 'S, M, L, XL',
  colorsText: 'Rosewood:#E11D48, Black:#0F172A',
  image: '',
  description: '',
  isFlashSale: false,
  isFeatured: true,
};

function parseColorsInput(colorsText) {
  return String(colorsText || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [namePart, hexPart] = entry.split(':');
      return {
        name: (namePart || 'Default').trim(),
        hex: (hexPart || '#E11D48').trim(),
      };
    });
}

function serializeColors(colors) {
  if (!Array.isArray(colors) || colors.length === 0) return 'Rosewood:#E11D48';
  return colors.map((c) => `${c.name}:${c.hex}`).join(', ');
}

export default function AdminCatalogTab() {
  const {
    categories,
    products,
    addCategory,
    deleteCategory,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useStore();

  // Category Form
  const [catName, setCatName] = useState('');
  const [catIcon, setCatIcon] = useState('💎');
  const [catSubs, setCatSubs] = useState('');

  // Product Form Modal/Drawer
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    ...EMPTY_PRODUCT_FORM,
    category: categories[0]?.slug || 'womens-fashion',
  });

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!catName.trim()) return;
    addCategory({
      name: catName,
      icon: catIcon || '🛍️',
      subCategories: catSubs,
    });
    setCatName('');
    setCatSubs('');
  };

  const openNewProduct = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_PRODUCT_FORM,
      category: categories[0]?.slug || 'womens-fashion',
      subCategory: categories[0]?.subCategories?.[0] || '',
    });
    setShowProductForm(true);
  };

  const openEditProduct = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      subCategory: product.subCategory || '',
      price: product.price,
      discountPrice: product.discountPrice || '',
      stock: product.stock,
      sizesText: (product.sizes || []).join(', '),
      colorsText: serializeColors(product.colors),
      image: product.image || '',
      description: product.description || '',
      isFlashSale: Boolean(product.isFlashSale),
      isFeatured: Boolean(product.isFeatured),
    });
    setShowProductForm(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      category: form.category,
      subCategory: form.subCategory.trim() || 'General',
      price: Number(form.price || 0),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : Number(form.price || 0),
      stock: Math.max(0, Number(form.stock || 0)),
      sizes: form.sizesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      colors: parseColorsInput(form.colorsText),
      image: form.image.trim() || FALLBACK_PRODUCT_IMAGE,
      description:
        form.description.trim() || 'High-quality curated item from FEMIA SHOP Bangladesh.',
      highlights: [
        '100% Quality Checked before dispatch',
        'Cash on Delivery available nationwide',
      ],
      isFlashSale: Boolean(form.isFlashSale),
      isFeatured: Boolean(form.isFeatured),
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setShowProductForm(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Dynamic Categories Manager */}
      <div className="bg-white rounded-2xl border border-rose-100 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
              <FolderPlus className="w-4 h-4 text-rose-600" />
              Dynamic Categories Manager
            </h3>
            <p className="text-xs text-slate-500">
              Add new niches anytime (e.g. Jewelry, Electronics, Home Decor)
            </p>
          </div>
        </div>

        <form onSubmit={handleAddCategory} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <input
            type="text"
            value={catIcon}
            onChange={(e) => setCatIcon(e.target.value)}
            placeholder="Icon"
            maxLength={4}
            className="sm:col-span-1 px-3 py-2 rounded-xl border border-slate-200 text-center text-sm focus:outline-none focus:border-rose-500"
          />
          <input
            type="text"
            required
            value={catName}
            onChange={(e) => setCatName(e.target.value)}
            placeholder="Category Name (e.g. Jewelry & Watches)"
            className="sm:col-span-4 px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-rose-500"
          />
          <input
            type="text"
            value={catSubs}
            onChange={(e) => setCatSubs(e.target.value)}
            placeholder="Sub-categories (comma-separated, e.g. Earrings, Necklaces)"
            className="sm:col-span-5 px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-rose-500"
          />
          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Category
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-slate-800"
            >
              <span>
                {cat.icon} {cat.name}
              </span>
              {categories.length > 1 && (
                <button
                  type="button"
                  onClick={() => deleteCategory(cat.id)}
                  aria-label={`Delete ${cat.name}`}
                  className="text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Products Manager */}
      <div className="bg-white rounded-2xl border border-rose-100 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Products Inventory ({products.length})
            </h3>
            <p className="text-xs text-slate-500">
              Add, edit, delete products or toggle Flash Sale urgency
            </p>
          </div>
          <button
            type="button"
            onClick={openNewProduct}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add New Product
          </button>
        </div>

        {/* Product Add / Edit Form */}
        {showProductForm && (
          <form
            onSubmit={handleSaveProduct}
            className="p-4 sm:p-5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-4 animate-slide-up"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-slate-900">
                {editingId ? 'Edit Product' : 'Create New Product'}
              </h4>
              <button
                type="button"
                onClick={() => setShowProductForm(false)}
                className="text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Katan Silk Bridal Saree"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Sub-Category
                </label>
                <input
                  type="text"
                  value={form.subCategory}
                  onChange={(e) => setForm({ ...form, subCategory: e.target.value })}
                  placeholder="e.g. 3-Piece Suits"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Regular Price (৳) *
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="2500"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Discount / Offer Price (৳)
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.discountPrice}
                  onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
                  placeholder="1890"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Stock Quantity *
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Sizes (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.sizesText}
                  onChange={(e) => setForm({ ...form, sizesText: e.target.value })}
                  placeholder="S, M, L, XL, XXL"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Colors/Shades (Name:#Hex, ...)
                </label>
                <input
                  type="text"
                  value={form.colorsText}
                  onChange={(e) => setForm({ ...form, colorsText: e.target.value })}
                  placeholder="Rose:#E11D48, Gold:#D97706"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Image URL
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="url"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                  />
                  {form.image && (
                    <img
                      src={form.image}
                      alt="Preview"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                      }}
                      className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                  )}
                </div>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Product Description
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe fabric, shade, authenticity, and fit..."
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-5 text-xs font-bold text-slate-700">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFlashSale}
                    onChange={(e) => setForm({ ...form, isFlashSale: e.target.checked })}
                    className="accent-rose-600 w-4 h-4"
                  />
                  <span className="inline-flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-500" /> Include in Flash Sale
                  </span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    className="accent-rose-600 w-4 h-4"
                  />
                  <span>Featured Product</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200/70 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  {editingId ? 'Save Changes' : 'Publish Product'}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Product Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 border-y border-slate-200 text-slate-600">
              <tr>
                <th className="py-3 px-3 font-bold">Product</th>
                <th className="py-3 px-3 font-bold">Category</th>
                <th className="py-3 px-3 font-bold">Price</th>
                <th className="py-3 px-3 font-bold">Stock</th>
                <th className="py-3 px-3 font-bold text-center">Flash Sale</th>
                <th className="py-3 px-3 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-rose-50/30">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5 max-w-[260px]">
                      <img
                        src={p.image || FALLBACK_PRODUCT_IMAGE}
                        alt={p.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                        }}
                        className="w-10 h-10 rounded-lg object-cover shrink-0 border border-slate-100"
                      />
                      <span className="font-bold text-slate-900 line-clamp-2">{p.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-600">
                    <span className="font-semibold text-slate-800">{p.subCategory}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-extrabold text-rose-600">
                      {formatBDT(getEffectivePrice(p))}
                    </span>
                    {p.discountPrice < p.price && (
                      <span className="block text-[10px] text-slate-400 line-through">
                        {formatBDT(p.price)}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        p.stock <= 0
                          ? 'bg-red-100 text-red-700'
                          : p.stock <= 6
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {p.stock} left
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => updateProduct(p.id, { isFlashSale: !p.isFlashSale })}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                        p.isFlashSale
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      <Zap className="w-3 h-3" />
                      {p.isFlashSale ? 'ON' : 'OFF'}
                    </button>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditProduct(p)}
                        aria-label={`Edit ${p.name}`}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-red-100 text-slate-700 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
