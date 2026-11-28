import React, { useMemo } from 'react';
import { ArrowUpDown, RotateCcw, PackageOpen } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getEffectivePrice } from '../../utils/formatters';
import ProductCard from './ProductCard';

export default function CategoryCatalog() {
  const {
    products,
    categories,
    selectedCategory,
    selectCategory,
    selectedSubCategory,
    setSelectedSubCategory,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
  } = useStore();

  const activeCategoryObj = useMemo(
    () => categories.find((c) => c.slug === selectedCategory) || null,
    [categories, selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedSubCategory !== 'all' && p.subCategory !== selectedSubCategory)
        return false;
      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          (p.subCategory || '').toLowerCase().includes(q) ||
          (p.description || '').toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
        break;
      case 'price-desc':
        sorted.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
        break;
      case 'top-rated':
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'newest':
        sorted.sort(
          (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        break;
      default:
        sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return sorted;
  }, [products, selectedCategory, selectedSubCategory, searchQuery, sortBy]);

  return (
    <section id="catalog-section" className="max-w-7xl mx-auto px-3 sm:px-6 mt-8 sm:mt-12">
      {/* Section Header + Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Explore Collection
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Showing {filteredProducts.length} curated{' '}
            {activeCategoryObj ? activeCategoryObj.name : 'items'}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 bg-white border border-rose-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-rose-600" />
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="top-rated">Top Rated</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        <button
          type="button"
          onClick={() => selectCategory('all')}
          className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
            selectedCategory === 'all'
              ? 'bg-rose-600 text-white border-rose-600 shadow-sm shadow-rose-200'
              : 'bg-white text-slate-700 border-rose-200/80 hover:border-rose-400 hover:bg-rose-50'
          }`}
        >
          ✨ All Products
        </button>

        {categories.map((cat) => {
          const isActive = selectedCategory === cat.slug;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.slug)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                isActive
                  ? 'bg-rose-600 text-white border-rose-600 shadow-sm shadow-rose-200'
                  : 'bg-white text-slate-700 border-rose-200/80 hover:border-rose-400 hover:bg-rose-50'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-Category Filter Pills */}
      {activeCategoryObj && activeCategoryObj.subCategories?.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 pb-1">
          <button
            type="button"
            onClick={() => setSelectedSubCategory('all')}
            className={`shrink-0 px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedSubCategory === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-rose-50 text-slate-600 hover:bg-rose-100'
            }`}
          >
            All {activeCategoryObj.name}
          </button>
          {activeCategoryObj.subCategories.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSubCategory(sub)}
              className={`shrink-0 px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedSubCategory === sub
                  ? 'bg-slate-900 text-white'
                  : 'bg-rose-50 text-slate-600 hover:bg-rose-100'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 mt-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl bg-white border border-rose-100 p-10 text-center">
          <PackageOpen className="w-12 h-12 text-rose-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900 mb-1">
            No matching products found
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-4">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              selectCategory('all');
              setSearchQuery('');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
