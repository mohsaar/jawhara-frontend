'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  categories,
  products,
  uniqueColors,
  uniqueSizes,
} from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import QuickViewModal from '@/components/quick-view-modal';
import { StaggerContainer, StaggerItem } from '@/components/motion-primitives';
import type { Product as ProductType } from '@/lib/mock-data';

type SortKey = 'newest' | 'price-asc' | 'price-desc';

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'newest', label: 'الأحدث' },
  { key: 'price-asc', label: 'السعر: من الأقل للأعلى' },
  { key: 'price-desc', label: 'السعر: من الأعلى للأقل' },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') ?? 'all';
  const initialSearch = searchParams.get('search') ?? '';

  const [category, setCategory] = useState<string>(initialCategory);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(4000);
  const [search, setSearch] = useState<string>(initialSearch);
  const [sort, setSort] = useState<SortKey>('newest');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState<ProductType | null>(null);

  const allSizes = useMemo(() => uniqueSizes(products), []);
  const allColors = useMemo(() => uniqueColors(products), []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== 'all')
      list = list.filter((p) => p.category_id === category);
    if (sizes.length)
      list = list.filter((p) =>
        p.variations.some((v) => sizes.includes(v.size))
      );
    if (colors.length)
      list = list.filter((p) =>
        p.variations.some((v) => colors.includes(v.color_name))
      );
    list = list.filter((p) => p.price <= maxPrice);
    const q = search.trim();
    if (q) list = list.filter((p) => p.title.includes(q) || p.description.includes(q));
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [category, sizes, colors, maxPrice, search, sort]);

  const toggleFrom = <T,>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const resetFilters = () => {
    setCategory('all');
    setSizes([]);
    setColors([]);
    setMaxPrice(4000);
    setSearch('');
    setSort('newest');
  };

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) +
    sizes.length +
    colors.length +
    (maxPrice < 4000 ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const filtersPanel = (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="mb-3.5 font-cairo text-sm font-bold text-charcoal">
          التصنيف
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {[{ id: 'all', name: 'الكل' }, ...categories].map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                category === c.id
                  ? 'border-champagne bg-champagne text-white'
                  : 'border-border bg-ivory text-charcoal hover:border-champagne'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="mb-3.5 font-cairo text-sm font-bold text-charcoal">
          المقاس
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {allSizes.map((s) => (
            <button
              key={s}
              onClick={() => setSizes((prev) => toggleFrom(prev, s))}
              className={`min-h-9 min-w-12 rounded-full border px-3 text-xs font-bold transition-colors ${
                sizes.includes(s)
                  ? 'border-champagne bg-champagne text-white'
                  : 'border-border bg-ivory text-charcoal hover:border-champagne'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="mb-3.5 font-cairo text-sm font-bold text-charcoal">
          اللون
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          {allColors.map((c) => (
            <button
              key={c.name}
              title={c.name}
              aria-label={c.name}
              onClick={() => setColors((prev) => toggleFrom(prev, c.name))}
              className={`h-8 w-8 shrink-0 rounded-full border-2 transition-transform hover:scale-110 ${
                colors.includes(c.name)
                  ? 'border-champagne ring-2 ring-champagne/40'
                  : 'border-border'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
        <p className="mt-2.5 text-[11px] text-muted-foreground">
          {colors.length > 0
            ? colors.join('، ')
            : 'اضغطي على لون لتصفية النتائج'}
        </p>
      </div>

      {/* Price */}
      <div>
        <h3 className="mb-3.5 font-cairo text-sm font-bold text-charcoal">
          أقصى سعر:{' '}
          <span className="text-champagne-dark">
            {maxPrice.toLocaleString('ar-EG')} ج.م
          </span>
        </h3>
        <input
          type="range"
          min={300}
          max={4000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="h-2 w-full cursor-pointer accent-champagne"
        />
        <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
          <span>٤٠٠٠ ج.م</span>
          <span>٣٠٠ ج.م</span>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-destructive/40 bg-ivory py-2.5 text-xs font-bold text-destructive transition-colors hover:bg-destructive/5"
        >
          <X className="h-3.5 w-3.5" />
          مسح كل الفلاتر ({activeFilterCount.toLocaleString('ar-EG')})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-cairo text-3xl font-extrabold text-charcoal sm:text-4xl">
          المتجر
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {filtered.length.toLocaleString('ar-EG')} منتج
        </p>
      </div>

      <nav aria-label="تصفحي التصنيفات" className="-mx-5 mb-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-2 lg:hidden">
        {[{ id: 'all', name: 'الكل' }, ...categories].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={category === item.id}
            onClick={() => setCategory(item.id)}
            className={`shrink-0 snap-start rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${category === item.id ? 'border-champagne bg-champagne text-white' : 'border-border bg-card text-charcoal'}`}
          >
            {item.name}
          </button>
        ))}
      </nav>

      {/* Search + sort bar */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex h-12 flex-1 items-center gap-3 rounded-full border border-border bg-card px-4">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحثي عن منتج..."
            className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted-foreground"
          />
          {search && (
            <button onClick={() => setSearch('')} aria-label="مسح البحث">
              <X className="h-4 w-4 text-muted-foreground hover:text-charcoal" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFiltersOpen(true)}
            className="flex h-12 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-bold text-charcoal lg:hidden"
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
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-12 rounded-full border border-border bg-card px-4 text-sm font-bold text-charcoal outline-none transition-colors focus:border-champagne"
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
            className="absolute inset-y-0 right-0 w-[85%] max-w-sm overflow-y-auto bg-ivory p-6 shadow-warm-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-cairo text-lg font-bold text-charcoal">
                الفلاتر
              </h2>
              <button
                onClick={() => setFiltersOpen(false)}
                aria-label="إغلاق"
                className="rounded-full p-2 hover:bg-secondary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filtersPanel}
            <button
              onClick={() => setFiltersOpen(false)}
              className="mt-8 w-full rounded-full bg-charcoal py-3 text-sm font-bold text-ivory"
            >
              عرض النتائج ({filtered.length.toLocaleString('ar-EG')})
            </button>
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
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
          <div className="h-10 w-40 animate-pulse rounded-xl bg-secondary" />
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
