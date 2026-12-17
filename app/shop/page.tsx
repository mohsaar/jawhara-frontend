'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { categories, products } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import QuickViewModal from '@/components/quick-view-modal';
import { StaggerContainer, StaggerItem } from '@/components/motion-primitives';
import type { Product as ProductType } from '@/lib/mock-data';

type SortKey = 'best-selling' | 'newest' | 'price-asc' | 'price-desc';

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'best-selling', label: 'الأكثر مبيعاً' },
  { key: 'newest', label: 'الأحدث' },
  { key: 'price-asc', label: 'الأقل سعراً' },
  { key: 'price-desc', label: 'الأعلى سعراً' },
];

const catalogMinPrice = Math.min(...products.map((product) => product.price));
const catalogMaxPrice = Math.max(...products.map((product) => product.price));

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') ?? 'all';
  const initialSearch = searchParams.get('search') ?? '';

  const [category, setCategory] = useState<string>(initialCategory);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(catalogMinPrice);
  const [maxPrice, setMaxPrice] = useState(catalogMaxPrice);
  const [search, setSearch] = useState<string>(initialSearch);
  const [sort, setSort] = useState<SortKey>('newest');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState<ProductType | null>(null);
  const filterDialogRef = useRef<HTMLDivElement>(null);

  const allSizes = useMemo(
    () =>
      Array.from(
        new Set(
          products.flatMap((product) =>
            product.variations
              .filter((variation) => variation.stock_quantity > 0)
              .map((variation) => variation.size)
          )
        )
      ),
    []
  );
  const allColors = useMemo(() => {
    const availableColors = new Map<string, string>();
    products.forEach((product) =>
      product.variations.forEach((variation) => {
        if (variation.stock_quantity > 0) {
          availableColors.set(variation.color_name, variation.color_hex);
        }
      })
    );
    return Array.from(availableColors, ([name, hex]) => ({ name, hex }));
  }, []);

  useEffect(() => {
    setCategory(searchParams.get('category') ?? 'all');
  }, [searchParams]);

  useEffect(() => {
    if (!filtersOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const dialog = filterDialogRef.current;
    document.body.style.overflow = 'hidden';
    dialog?.focus();

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFiltersOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled), select:not(:disabled), summary, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleDialogKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleDialogKeyDown);
      previousFocus?.focus();
    };
  }, [filtersOpen]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category === 'apparel') {
      list = list.filter((product) => ['scarves', 'children'].includes(product.category_id));
    } else if (category !== 'all') {
      list = list.filter((product) => product.category_id === category);
    }
    if (sizes.length || colors.length)
      list = list.filter((product) =>
        product.variations.some(
          (variation) =>
            variation.stock_quantity > 0 &&
            (!sizes.length || sizes.includes(variation.size)) &&
            (!colors.length || colors.includes(variation.color_name))
        )
      );
    list = list.filter(
      (product) => product.price >= minPrice && product.price <= maxPrice
    );
    const q = search.trim();
    if (q) list = list.filter((p) => p.title.includes(q) || p.description.includes(q));
    if (sort === 'best-selling') {
      list.sort((a, b) => b.reviews_count - a.reviews_count || b.rating - a.rating);
    }
    if (sort === 'newest') list.sort((a, b) => b.id - a.id);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [category, sizes, colors, minPrice, maxPrice, search, sort]);

  const toggleFrom = <T,>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const resetFilters = () => {
    setCategory('all');
    setSizes([]);
    setColors([]);
    setMinPrice(catalogMinPrice);
    setMaxPrice(catalogMaxPrice);
    setSearch('');
    setSort('newest');
  };

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) +
    sizes.length +
    colors.length +
    (minPrice > catalogMinPrice || maxPrice < catalogMaxPrice ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const filtersPanel = (
    <div className="flex flex-col gap-3">
      <details className="group border-b border-border pb-3" open>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 font-cairo text-sm font-bold text-charcoal">
          <span>التصنيف</span>
          <span className="flex items-center gap-2">
            {category !== 'all' && (
              <span className="rounded-full bg-champagne/10 px-2 py-0.5 font-tajawal text-xs text-champagne-dark">
                ١ مختار
              </span>
            )}
            <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>
        <div className="mt-3 flex flex-wrap gap-2">
          {[{ id: 'all', name: 'الكل' }, { id: 'apparel', name: 'أزياء وطرح ومنتجات أطفال' }, ...categories].map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={`min-h-10 rounded-full border px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                category === item.id
                  ? 'border-champagne bg-champagne text-white'
                  : 'border-border bg-white text-charcoal hover:border-champagne'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </details>

      <details className="group border-b border-border pb-3">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 font-cairo text-sm font-bold text-charcoal">
          <span>المقاس</span>
          <span className="flex items-center gap-2">
            {sizes.length > 0 && (
              <span className="rounded-full bg-champagne/10 px-2 py-0.5 font-tajawal text-xs text-champagne-dark">
                {sizes.length.toLocaleString('ar-EG')} مختار
              </span>
            )}
            <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>
        <div className="mt-3 flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              type="button"
              aria-pressed={sizes.includes(size)}
              onClick={() => setSizes((previous) => toggleFrom(previous, size))}
              className={`min-h-10 min-w-12 rounded-full border px-3 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                sizes.includes(size)
                  ? 'border-champagne bg-champagne text-white'
                  : 'border-border bg-white text-charcoal hover:border-champagne'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </details>

      <details className="group border-b border-border pb-3">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 font-cairo text-sm font-bold text-charcoal">
          <span>اللون</span>
          <span className="flex items-center gap-2">
            {colors.length > 0 && (
              <span className="rounded-full bg-champagne/10 px-2 py-0.5 font-tajawal text-xs text-champagne-dark">
                {colors.length.toLocaleString('ar-EG')} مختار
              </span>
            )}
            <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {allColors.map((color) => (
            <button
              key={color.name}
              type="button"
              title={color.name}
              aria-label={color.name}
              aria-pressed={colors.includes(color.name)}
              onClick={() => setColors((previous) => toggleFrom(previous, color.name))}
              className={`flex min-h-10 min-w-0 items-center gap-2 rounded-xl border px-2 text-start text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                colors.includes(color.name)
                  ? 'border-champagne bg-champagne/10 text-champagne-dark'
                  : 'border-border bg-white text-charcoal hover:border-champagne'
              }`}
            >
              <span
                className="size-4 shrink-0 rounded-full border border-charcoal/15"
                style={{ backgroundColor: color.hex }}
                aria-hidden="true"
              />
              <span className="truncate">{color.name}</span>
            </button>
          ))}
        </div>
      </details>

      <details className="group border-b border-border pb-3" open>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-1 font-cairo text-sm font-bold text-charcoal">
          <span>نطاق السعر</span>
          {minPrice > catalogMinPrice || maxPrice < catalogMaxPrice ? (
            <span className="flex items-center gap-2">
              <span className="font-tajawal text-xs font-semibold text-champagne-dark">
                {minPrice.toLocaleString('ar-EG')}–{maxPrice.toLocaleString('ar-EG')} ج.م
              </span>
              <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </span>
          ) : (
            <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          )}
        </summary>
        <div className="mt-3 flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-muted-foreground">
            <span className="flex items-center justify-between gap-2">
              <span>من</span>
              <span className="text-charcoal">{minPrice.toLocaleString('ar-EG')} ج.م</span>
            </span>
            <input
              type="range"
              min={catalogMinPrice}
              max={maxPrice}
              step={10}
              value={minPrice}
              aria-label="الحد الأدنى للسعر"
              onChange={(event) => setMinPrice(Number(event.target.value))}
              className="h-2 w-full cursor-pointer"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-muted-foreground">
            <span className="flex items-center justify-between gap-2">
              <span>إلى</span>
              <span className="text-charcoal">{maxPrice.toLocaleString('ar-EG')} ج.م</span>
            </span>
            <input
              type="range"
              min={minPrice}
              max={catalogMaxPrice}
              step={10}
              value={maxPrice}
              aria-label="الحد الأعلى للسعر"
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="h-2 w-full cursor-pointer"
            />
          </label>
          <div className="flex justify-between text-[11px] text-muted-foreground">
            <span>{catalogMinPrice.toLocaleString('ar-EG')} ج.م</span>
            <span>{catalogMaxPrice.toLocaleString('ar-EG')} ج.م</span>
          </div>
        </div>
      </details>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-champagne/40 bg-white py-2.5 text-xs font-bold text-champagne-dark transition-colors hover:bg-champagne/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
        >
          <X className="size-4" aria-hidden="true" />
          مسح الفلاتر ({activeFilterCount.toLocaleString('ar-EG')})
        </button>
      )}
    </div>
  );

  return (
    <div className="shop-catalog mx-auto max-w-7xl bg-background px-5 pb-20 pt-28 md:pb-0 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-cairo text-3xl font-extrabold text-charcoal sm:text-4xl">
          المتجر
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {filtered.length.toLocaleString('ar-EG')} منتج
        </p>
      </div>

      <nav aria-label="تصفحي التصنيفات" className="no-scrollbar -mx-5 mb-5 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain scroll-smooth px-5 pb-2 touch-pan-x lg:hidden">
        {[{ id: 'all', name: 'الكل' }, { id: 'apparel', name: 'أزياء وطرح ومنتجات أطفال' }, { id: 'accessories', name: 'مجوهرات وإكسسوارات' }, { id: 'care', name: 'عناية وعطور' }].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}
            className={`min-h-11 shrink-0 snap-start rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${category === item.id ? 'border-champagne bg-champagne text-white' : 'border-border bg-card text-charcoal hover:border-champagne'}`}
          >
            {item.name}
          </button>
        ))}
      </nav>

      {/* Search + sort bar */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex h-12 flex-1 items-center gap-3 rounded-full border border-border bg-card px-4">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="shop-search" className="sr-only">
            البحث عن المنتجات
          </label>
          <input
            id="shop-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحثي عن منتج..."
            className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted-foreground"
          />
          {search && (
            <button type="button" onClick={() => setSearch('')} aria-label="مسح البحث">
              <X className="h-4 w-4 text-muted-foreground hover:text-charcoal" />
            </button>
          )}
        </div>
        <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:gap-3">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="shop-filter-dialog"
            aria-label={activeFilterCount > 0 ? `الفلاتر، ${activeFilterCount.toLocaleString('ar-EG')} فلاتر نشطة` : 'فتح الفلاتر'}
            onClick={() => setFiltersOpen(true)}
            className="flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-border bg-card px-3 text-sm font-bold text-charcoal transition-colors hover:border-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne sm:flex-none sm:px-5 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            الفلاتر
            {activeFilterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-champagne text-[10px] text-white">
                {activeFilterCount.toLocaleString('ar-EG')}
              </span>
            )}
          </button>
          <select
            aria-label="ترتيب المنتجات"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-12 min-w-0 flex-1 rounded-full border border-border bg-card px-3 text-xs font-bold text-charcoal outline-none transition-colors focus:border-champagne focus:ring-2 focus:ring-champagne/20 sm:w-auto sm:flex-none sm:px-4 sm:text-sm"
          >
            {sortOptions.map((o) => (
              <option key={o.key} value={o.key}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-28 rounded-3xl border border-border bg-card p-7">
            {filtersPanel}
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border py-24 text-center">
              <Search className="mb-4 h-10 w-10 text-muted-foreground" />
              <p className="font-cairo text-lg font-bold text-charcoal">
                لا توجد منتجات مطابقة
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                جرّبي تعديل الفلاتر أو كلمة البحث
              </p>
              <button
                onClick={resetFilters}
                className="mt-5 rounded-full bg-charcoal px-6 py-2.5 text-sm font-bold text-ivory"
              >
                مسح الفلاتر
              </button>
            </div>
          ) : (
            <StaggerContainer
              key={`${category}-${sizes.join()}-${colors.join()}-${maxPrice}-${sort}-${search}`}
              className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-3"
              viewport={{ once: true, amount: 'some' }}
            >
              {filtered.map((p) => (
                <StaggerItem key={p.id}>
                  <ProductCard product={p} onQuickView={setQuickView} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      {filtersOpen && (
        <div
          className="fixed inset-0 z-[80] bg-charcoal/50 backdrop-blur-sm lg:hidden"
          onClick={() => setFiltersOpen(false)}
        >
          <div
            ref={filterDialogRef}
            id="shop-filter-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="shop-filter-title"
            tabIndex={-1}
            className="absolute inset-y-0 right-0 w-[88%] max-w-sm overflow-y-auto bg-ivory p-5 pb-0 shadow-warm-lg sm:p-6 sm:pb-0"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 id="shop-filter-title" className="font-cairo text-lg font-bold text-charcoal">
                  الفلاتر
                </h2>
                <p className="text-xs text-muted-foreground">
                  {filtered.length.toLocaleString('ar-EG')} منتج متاح
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="إغلاق الفلاتر"
                className="rounded-full p-2 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filtersPanel}
            <div className="sticky bottom-0 -mx-5 mt-5 bg-ivory px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 sm:-mx-6 sm:px-6">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="min-h-12 w-full rounded-full bg-charcoal py-3 text-sm font-bold text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                عرض النتائج ({filtered.length.toLocaleString('ar-EG')})
              </button>
            </div>
          </div>
        </div>
      )}

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
  fallback={
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 md:pb-0 lg:px-8">
          <div className="h-10 w-40 animate-pulse rounded-xl bg-secondary" />
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
