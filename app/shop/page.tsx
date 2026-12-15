'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X, ChevronDown, RotateCcw } from 'lucide-react';
import { categories, products } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import QuickViewModal from '@/components/quick-view-modal';
import { StaggerContainer, StaggerItem } from '@/components/motion-primitives';
import type { Product as ProductType } from '@/lib/mock-data';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';
type TagKey = 'new' | 'discounted';

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'الأبرز' },
  { key: 'price-asc', label: 'السعر: من الأقل للأعلى' },
  { key: 'price-desc', label: 'السعر: من الأعلى للأقل' },
  { key: 'rating', label: 'الأعلى تقييماً' },
];

const priceTiers = [
  { label: 'أقل من ٥٠٠ ج.م', min: 0, max: 499 },
  { label: '٥٠٠ – ١٠٠٠ ج.م', min: 500, max: 1000 },
  { label: 'أكثر من ١٠٠٠ ج.م', min: 1001, max: 10000 },
];

const popularSearches = ['أساور', 'خواتم', 'طرح حرير', 'شال', 'عطور'];
const productSearchAliases: Record<number, string[]> = {
  1: ['أساور', 'سوار'],
  2: ['خواتم'],
  5: ['طرح حرير', 'حرير'],
  6: ['شالات'],
  8: ['عطور'],
};
const normalizeArabic = (value: string) =>
  value.toLocaleLowerCase('ar-EG').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ًٌٍَُِّْـ]/g, '').trim();

function ShopContent() {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState<string>(searchParams.get('category') ?? 'all');
  const [search, setSearch] = useState<string>(searchParams.get('search') ?? '');
  const [sort, setSort] = useState<SortKey>('featured');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [availability, setAvailability] = useState(false);
  const [tags, setTags] = useState<TagKey[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [quickView, setQuickView] = useState<ProductType | null>(null);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== 'all') list = list.filter((product) => product.category_id === category);
    if (availability) list = list.filter((product) => product.variations.some((variation) => variation.stock_quantity > 0));
    if (tags.includes('new')) list = list.filter((product) => product.is_new);
    if (tags.includes('discounted')) list = list.filter((product) => Boolean(product.old_price && product.old_price > product.price));
    const min = minPrice === '' ? 0 : Number(minPrice);
    const max = maxPrice === '' ? Number.POSITIVE_INFINITY : Number(maxPrice);
    list = list.filter((product) => product.price >= min && product.price <= max);
    const query = normalizeArabic(search);
    if (query) {
      list = list.filter((product) => {
        const productCategory = categories.find((item) => item.id === product.category_id)?.name ?? '';
        return normalizeArabic(`${product.title} ${product.description} ${productCategory} ${productSearchAliases[product.id]?.join(' ') ?? ''}`).includes(query);
      });
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviews_count - a.reviews_count);
    return list;
  }, [availability, category, maxPrice, minPrice, search, sort, tags]);

  const activeFilterCount =
    Number(category !== 'all') + Number(minPrice !== '') + Number(maxPrice !== '') +
    Number(availability) + tags.length;

  const resetFilters = () => {
    setCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setAvailability(false);
    setTags([]);
    setSearch('');
    setSort('featured');
  };

  const setPriceTier = (min: number, max: number) => {
    setMinPrice(String(min));
    setMaxPrice(max === 10000 ? '' : String(max));
  };

  const filtersPanel = (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-3 font-cairo text-sm font-bold text-charcoal">التصنيف</h3>
        <div className="flex flex-wrap gap-2">
          {[{ id: 'all', name: 'الكل' }, ...categories].map((item) => (
            <button key={item.id} type="button" onClick={() => setCategory(item.id)} aria-pressed={category === item.id}
              className={`rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${category === item.id ? 'border-champagne bg-champagne text-white' : 'border-border bg-card text-charcoal hover:border-champagne'}`}>
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-cairo text-sm font-bold text-charcoal">السعر <span className="font-normal text-muted-foreground">(ج.م)</span></h3>
        <div className="flex items-center gap-2">
          <label className="flex min-w-0 flex-1 flex-col gap-1 text-[11px] text-muted-foreground">من
            <input aria-label="أقل سعر بالجنيه المصري" inputMode="numeric" type="number" min="0" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder="بدون حد أدنى" className="h-10 min-w-0 rounded-xl border border-border bg-card px-3 text-sm text-charcoal outline-none focus:border-champagne" />
          </label>
          <span className="mt-5 text-muted-foreground">—</span>
          <label className="flex min-w-0 flex-1 flex-col gap-1 text-[11px] text-muted-foreground">إلى
            <input aria-label="أقصى سعر بالجنيه المصري" inputMode="numeric" type="number" min="0" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="بدون حد أعلى" className="h-10 min-w-0 rounded-xl border border-border bg-card px-3 text-sm text-charcoal outline-none focus:border-champagne" />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {priceTiers.map((tier) => {
            const selected = minPrice === String(tier.min) && maxPrice === (tier.max === 10000 ? '' : String(tier.max));
            return <button key={tier.label} type="button" onClick={() => setPriceTier(tier.min, tier.max)} aria-pressed={selected}
              className={`rounded-full border px-3 py-1.5 text-[11px] font-bold transition-colors ${selected ? 'border-champagne bg-champagne/10 text-champagne-dark' : 'border-border text-muted-foreground hover:border-champagne hover:text-charcoal'}`}>
              {tier.label}
            </button>;
          })}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-cairo text-sm font-bold text-charcoal">التوفر والعروض</h3>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => setAvailability((value) => !value)} aria-pressed={availability}
            className={`rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${availability ? 'border-champagne bg-champagne/10 text-champagne-dark' : 'border-border text-charcoal hover:border-champagne'}`}>
            متوفر الآن
          </button>
          {([{ key: 'new', label: 'جديد' }, { key: 'discounted', label: 'عروض وخصومات' }] as const).map((tag) => {
            const selected = tags.includes(tag.key);
            return <button key={tag.key} type="button" onClick={() => setTags((current) => selected ? current.filter((item) => item !== tag.key) : [...current, tag.key])} aria-pressed={selected}
              className={`rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${selected ? 'border-champagne bg-champagne/10 text-champagne-dark' : 'border-border text-charcoal hover:border-champagne'}`}>
              {tag.label}
            </button>;
          })}
        </div>
      </div>
      {activeFilterCount > 0 && (
        <button type="button" onClick={resetFilters} className="inline-flex items-center gap-2 self-start text-xs font-bold text-muted-foreground transition-colors hover:text-charcoal">
          <RotateCcw className="h-3.5 w-3.5" /> إعادة ضبط الفلاتر
        </button>
      )}
    </div>
  );

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <header className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.16em] text-champagne-dark">تسوّقي على ذوقك</p>
          <h1 className="font-cairo text-3xl font-extrabold text-charcoal sm:text-4xl">المتجر</h1>
        </div>
        <p aria-live="polite" className="text-sm text-muted-foreground"><span className="font-bold text-charcoal">{filtered.length.toLocaleString('ar-EG')}</span> منتج</p>
      </header>

      <section aria-label="البحث وتصفية المنتجات" className="mb-8 rounded-3xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <div className="flex h-12 items-center gap-3 rounded-full border border-border bg-background px-4 focus-within:border-champagne">
              <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input type="search" role="combobox" aria-label="ابحثي عن منتج" aria-autocomplete="list" aria-expanded={suggestionsOpen} aria-controls="shop-search-suggestions" value={search} onFocus={() => setSuggestionsOpen(true)} onBlur={() => window.setTimeout(() => setSuggestionsOpen(false), 120)} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') setSuggestionsOpen(false); }} placeholder="ابحثي عن أساور، خواتم، طرح حرير أو عطور..." className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted-foreground" />
              {search && <button type="button" onClick={() => setSearch('')} aria-label="مسح البحث" className="rounded-full p-1 text-muted-foreground hover:text-charcoal"><X className="h-4 w-4" /></button>}
            </div>
            {suggestionsOpen && (
              <div id="shop-search-suggestions" role="listbox" aria-label="اقتراحات البحث" className="absolute inset-x-0 top-[calc(100%+8px)] z-30 rounded-2xl border border-border bg-card p-3 shadow-warm-lg">
                <p className="mb-2 px-2 text-[11px] font-bold text-muted-foreground">{search ? 'تصفحي التصنيفات' : 'عمليات بحث رائجة'}</p>
                <div className="flex flex-wrap gap-2">
                  {(search ? categories.map((item) => item.name) : popularSearches).map((suggestion) => (
                    <button key={suggestion} type="button" role="option" aria-selected="false" onMouseDown={(event) => event.preventDefault()} onClick={() => { setSearch(suggestion); setSuggestionsOpen(false); }} className="rounded-full bg-secondary px-3 py-2 text-xs font-bold text-charcoal transition-colors hover:bg-champagne/15">
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setFiltersOpen(true)} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-border px-4 text-sm font-bold text-charcoal transition-colors hover:border-champagne lg:hidden">
              <SlidersHorizontal className="h-4 w-4" /> الفلاتر{activeFilterCount > 0 && <span className="rounded-full bg-champagne px-2 py-0.5 text-[10px] text-white">{activeFilterCount.toLocaleString('ar-EG')}</span>}
            </button>
            <label className="relative flex h-12 flex-1 items-center lg:w-64 lg:flex-none">
              <span className="sr-only">ترتيب المنتجات</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)} className="h-12 w-full appearance-none rounded-full border border-border bg-background px-4 pe-10 text-sm font-bold text-charcoal outline-none transition-colors focus:border-champagne">
                {sortOptions.map((option) => <option key={option.key} value={option.key}>{option.label}</option>)}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute left-4 h-4 w-4 text-muted-foreground" />
            </label>
          </div>
        </div>

        <div className="mt-5 hidden border-t border-border pt-5 lg:block">{filtersPanel}</div>
      </section>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border py-24 text-center">
          <Search aria-hidden="true" className="mb-4 h-10 w-10 text-muted-foreground" />
          <p className="font-cairo text-lg font-bold text-charcoal">لا توجد منتجات مطابقة</p>
          <p className="mt-2 text-sm text-muted-foreground">جرّبي تعديل الفلاتر أو كلمة البحث</p>
          <button type="button" onClick={resetFilters} className="mt-5 rounded-full bg-charcoal px-6 py-2.5 text-sm font-bold text-ivory">إعادة ضبط البحث والفلاتر</button>
        </div>
      ) : (
        <StaggerContainer key={`${category}-${minPrice}-${maxPrice}-${availability}-${tags.join()}-${sort}-${search}`} className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => <StaggerItem key={product.id}><ProductCard product={product} onQuickView={setQuickView} /></StaggerItem>)}
        </StaggerContainer>
      )}

      {filtersOpen && (
        <div className="fixed inset-0 z-[80] bg-charcoal/50 backdrop-blur-sm lg:hidden" onClick={() => setFiltersOpen(false)}>
          <section role="dialog" aria-modal="true" aria-labelledby="mobile-filters-title" className="absolute inset-y-0 right-0 w-[88%] max-w-md overflow-y-auto bg-ivory p-5 shadow-warm-lg" onClick={(event) => event.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between">
              <div><p className="text-xs text-muted-foreground">{filtered.length.toLocaleString('ar-EG')} منتج</p><h2 id="mobile-filters-title" className="font-cairo text-lg font-bold text-charcoal">الفلاتر</h2></div>
              <button type="button" onClick={() => setFiltersOpen(false)} aria-label="إغلاق الفلاتر" className="rounded-full p-2 hover:bg-secondary"><X className="h-5 w-5" /></button>
            </div>
            {filtersPanel}
            <button type="button" onClick={() => setFiltersOpen(false)} className="mt-8 w-full rounded-full bg-charcoal py-3 text-sm font-bold text-ivory">عرض {filtered.length.toLocaleString('ar-EG')} نتيجة</button>
          </section>
        </div>
      )}

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </main>
  );
}

export default function ShopPage() {
  return <Suspense fallback={<div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8"><div className="h-10 w-40 animate-pulse rounded-xl bg-secondary" /></div>}><ShopContent /></Suspense>;
}
