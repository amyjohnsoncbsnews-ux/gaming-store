import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, SlidersHorizontal, X, Star } from 'lucide-react';
import { CATEGORY_MAP, CATEGORIES, getDiscountPercent, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { CategorySlug, ProductCondition } from '../types/store';
import { ProductCard } from '../components/ProductCard';

interface CatalogPageProps {
  categorySlug?: CategorySlug;
  isSearchPage?: boolean;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount' | 'newest';

export const CatalogPage: React.FC<CatalogPageProps> = ({
  categorySlug,
  isSearchPage = false,
}) => {
  const { route, navigate } = useStore();
  const initialSub = route.query.get('sub') || '';
  const initialQuery = route.query.get('q') || '';
  const initialSort = (route.query.get('sort') as SortOption) || 'featured';

  const [selectedSub, setSelectedSub] = useState(initialSub);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<ProductCondition[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const searchQuery = isSearchPage ? initialQuery.trim() : '';
  const categoryMeta = categorySlug ? CATEGORY_MAP[categorySlug] : undefined;

  useEffect(() => {
    setSelectedSub(route.query.get('sub') || '');
    setSortBy((route.query.get('sort') as SortOption) || 'featured');
    setSelectedBrands([]);
    setSelectedPlatforms([]);
    setSelectedConditions([]);
    setMinRating(0);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setMaxPrice(3000);
    setVisibleCount(12);
  }, [categorySlug, isSearchPage, route.query.get('sub'), route.query.get('q')]);

  const baseProducts = useMemo(() => {
    if (isSearchPage) {
      if (!searchQuery) return PRODUCTS;
      const q = searchQuery.toLowerCase();
      return PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          CATEGORY_MAP[p.category].name.toLowerCase().includes(q) ||
          (p.platform && p.platform.toLowerCase().includes(q)) ||
          (p.genre && p.genre.toLowerCase().includes(q)) ||
          p.sku.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.subcategories.some((s) => s.toLowerCase().includes(q))
      );
    }
    return categorySlug ? PRODUCTS.filter((p) => p.category === categorySlug) : PRODUCTS;
  }, [categorySlug, isSearchPage, searchQuery]);

  const availableBrands = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.brand))).sort(),
    [baseProducts]
  );

  const availablePlatforms = useMemo(
    () =>
      Array.from(
        new Set(baseProducts.map((p) => p.platform).filter((x): x is string => Boolean(x)))
      ).sort(),
    [baseProducts]
  );

  const availableConditions = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.condition))).sort() as ProductCondition[],
    [baseProducts]
  );

  const highestBasePrice = useMemo(() => {
    const max = baseProducts.reduce((m, p) => Math.max(m, p.price), 100);
    return Math.ceil(max / 50) * 50;
  }, [baseProducts]);

  useEffect(() => {
    setMaxPrice(highestBasePrice);
  }, [highestBasePrice]);

  const filteredProducts = useMemo(() => {
    let list = [...baseProducts];

    if (selectedSub) {
      list = list.filter((p) => p.subcategories.includes(selectedSub));
    }
    if (selectedBrands.length > 0) {
      list = list.filter((p) => selectedBrands.includes(p.brand));
    }
    if (selectedPlatforms.length > 0) {
      list = list.filter((p) => p.platform && selectedPlatforms.includes(p.platform));
    }
    if (selectedConditions.length > 0) {
      list = list.filter((p) => selectedConditions.includes(p.condition));
    }
    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating);
    }
    if (inStockOnly) {
      list = list.filter((p) => p.stockStatus !== 'Out of Stock');
    }
    if (onSaleOnly) {
      list = list.filter((p) => getDiscountPercent(p) > 0);
    }
    list = list.filter((p) => p.price <= maxPrice);

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'discount':
        list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
        break;
      case 'newest':
        list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
        break;
      default:
        list.sort(
          (a, b) =>
            Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller)) ||
            b.rating - a.rating
        );
    }

    return list;
  }, [
    baseProducts,
    selectedSub,
    selectedBrands,
    selectedPlatforms,
    selectedConditions,
    minRating,
    inStockOnly,
    onSaleOnly,
    maxPrice,
    sortBy,
  ]);

  const toggleItem = <T,>(arr: T[], setArr: React.Dispatch<React.SetStateAction<T[]>>, val: T) => {
    setArr((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  const resetFilters = () => {
    setSelectedSub('');
    setSelectedBrands([]);
    setSelectedPlatforms([]);
    setSelectedConditions([]);
    setMinRating(0);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setMaxPrice(highestBasePrice);
  };

  const activeFilterCount =
    (selectedSub ? 1 : 0) +
    selectedBrands.length +
    selectedPlatforms.length +
    selectedConditions.length +
    (minRating > 0 ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0) +
    (maxPrice < highestBasePrice ? 1 : 0);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-[#111827]">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#7C3AED] hover:underline cursor-pointer"
          >
            Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Price range */}
      <div className="pt-4 border-t border-slate-200/80">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-[#111827] uppercase tracking-wider">
            Max Price
          </span>
          <span className="text-xs font-semibold text-[#7C3AED] tabular-nums">
            Up to ${maxPrice.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          min={25}
          max={Math.max(50, highestBasePrice)}
          step={25}
          value={Math.min(maxPrice, highestBasePrice)}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-[#7C3AED] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 tabular-nums mt-1">
          <span>$25</span>
          <span>${highestBasePrice.toLocaleString()}</span>
        </div>
      </div>

      {/* Availability & Discount */}
      <div className="pt-4 border-t border-slate-200/80 space-y-2.5">
        <p className="text-xs font-bold text-[#111827] uppercase tracking-wider">
          Availability &amp; Offers
        </p>
        <label className="flex items-center gap-2.5 text-sm text-[#1F2937] cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded border-slate-300 accent-[#7C3AED]"
          />
          In stock only
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#1F2937] cursor-pointer">
          <input
            type="checkbox"
            checked={onSaleOnly}
            onChange={(e) => setOnSaleOnly(e.target.checked)}
            className="rounded border-slate-300 accent-[#7C3AED]"
          />
          On sale / discounted
        </label>
      </div>

      {/* Brand */}
      {availableBrands.length > 1 && (
        <div className="pt-4 border-t border-slate-200/80 space-y-2">
          <p className="text-xs font-bold text-[#111827] uppercase tracking-wider">Brand</p>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {availableBrands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-2.5 text-sm text-[#1F2937] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => toggleItem(selectedBrands, setSelectedBrands, brand)}
                  className="rounded border-slate-300 accent-[#7C3AED]"
                />
                {brand}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Platform / OS (only shown when category has platform values) */}
      {availablePlatforms.length > 1 && (
        <div className="pt-4 border-t border-slate-200/80 space-y-2">
          <p className="text-xs font-bold text-[#111827] uppercase tracking-wider">Platform</p>
          <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
            {availablePlatforms.map((plat) => (
              <label
                key={plat}
                className="flex items-center gap-2.5 text-sm text-[#1F2937] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedPlatforms.includes(plat)}
                  onChange={() => toggleItem(selectedPlatforms, setSelectedPlatforms, plat)}
                  className="rounded border-slate-300 accent-[#7C3AED]"
                />
                {plat}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Condition */}
      {availableConditions.length > 1 && (
        <div className="pt-4 border-t border-slate-200/80 space-y-2">
          <p className="text-xs font-bold text-[#111827] uppercase tracking-wider">Condition</p>
          {availableConditions.map((cond) => (
            <label
              key={cond}
              className="flex items-center gap-2.5 text-sm text-[#1F2937] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedConditions.includes(cond)}
                onChange={() => toggleItem(selectedConditions, setSelectedConditions, cond)}
                className="rounded border-slate-300 accent-[#7C3AED]"
              />
              {cond}
            </label>
          ))}
        </div>
      )}

      {/* Rating */}
      <div className="pt-4 border-t border-slate-200/80 space-y-2">
        <p className="text-xs font-bold text-[#111827] uppercase tracking-wider">Customer Rating</p>
        {[4.5, 4, 0].map((val) => (
          <button
            key={val}
            type="button"
            onClick={() => setMinRating(val)}
            className={`w-full text-left py-1.5 px-2.5 rounded-lg text-sm flex items-center gap-2 transition-colors cursor-pointer ${
              minRating === val
                ? 'bg-[#8B5CF6]/10 text-[#7C3AED] font-semibold'
                : 'text-[#1F2937] hover:bg-slate-100'
            }`}
          >
            {val === 0 ? (
              <span>All ratings</span>
            ) : (
              <>
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="tabular-nums">{val}+ stars</span>
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 min-h-[70vh]">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#64748B] mb-5 flex-wrap">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="hover:text-[#7C3AED] cursor-pointer"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#111827] font-semibold">
          {isSearchPage
            ? searchQuery
              ? `Search: "${searchQuery}"`
              : 'All Products'
            : categoryMeta?.name}
        </span>
        {selectedSub && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#7C3AED] font-semibold">{selectedSub}</span>
          </>
        )}
      </nav>

      {/* Page Header */}
      <div className="pb-6 border-b border-slate-200/80">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-[-0.02em]">
          {isSearchPage
            ? searchQuery
              ? `Results for "${searchQuery}"`
              : 'All NEXPLAY Products'
            : categoryMeta?.name}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#64748B] max-w-2xl">
          {isSearchPage
            ? 'Browse matching demonstration inventory across all six NEXPLAY categories.'
            : categoryMeta?.description}
        </p>

        {/* Subcategory interactive filter buttons */}
        {categoryMeta && (
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSub('')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                !selectedSub
                  ? 'bg-[#111827] text-white'
                  : 'bg-white border border-slate-200 text-[#1F2937] hover:border-[#8B5CF6]'
              }`}
            >
              All {categoryMeta.name}
            </button>
            {categoryMeta.subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSub(selectedSub === sub ? '' : sub)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  selectedSub === sub
                    ? 'bg-[#7C3AED] text-white'
                    : 'bg-white border border-slate-200 text-[#1F2937] hover:border-[#8B5CF6]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Quick category links on search page */}
        {isSearchPage && (
          <div className="mt-5 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigate(`/category/${cat.slug}`)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-[#1F2937] hover:border-[#8B5CF6] hover:text-[#7C3AED] transition-colors cursor-pointer"
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main layout: Sidebar + Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 bg-white rounded-xl border border-slate-200/80 p-5">
            {FilterPanel}
          </div>
        </aside>

        {/* Product Area */}
        <div className="lg:col-span-9">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden h-10 px-3.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#111827] flex items-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </button>
              <p className="text-sm text-[#64748B] tabular-nums">
                Showing <span className="font-semibold text-[#111827]">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="hidden sm:inline text-xs font-medium text-[#64748B]">
                Sort by
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3 rounded-lg bg-white border border-slate-200 text-sm font-medium text-[#111827] focus:border-[#8B5CF6] outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="discount">Biggest Discount</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {displayedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {filteredProducts.length > visibleCount && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((v) => v + 9)}
                    className="h-11 px-8 rounded-lg bg-white border border-slate-300 hover:border-[#8B5CF6] text-sm font-semibold text-[#111827] transition-colors cursor-pointer"
                  >
                    Load More Products ({filteredProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
              <h3 className="text-lg font-bold text-[#111827]">No matching products</h3>
              <p className="text-sm text-[#64748B] mt-1.5 max-w-md mx-auto">
                Try adjusting your filters or searching with broader keywords across our six categories.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 h-10 px-6 rounded-lg bg-[#7C3AED] text-white text-sm font-semibold hover:bg-[#6D28D9] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#111827]/45"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-white h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-[#111827]">Filter Products</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-slate-500 cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full h-11 rounded-lg bg-[#7C3AED] text-white text-sm font-bold cursor-pointer"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
