'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import {
  discountPercent,
  formatPrice,
  getProduct,
  getProductReviews,
  products,
} from '@/lib/mock-data';
import { useStore } from '@/context/store-context';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion-primitives';
import ProductCard from '@/components/product-card';
import ProductReviewForm, { type ReviewSubmission } from '@/components/product-review-form';

const accordionIcons = { Truck, RotateCcw, ShieldCheck, Check };

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const product = getProduct(Number(params?.id));
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [variationId, setVariationId] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>('fabric');
  const [added, setAdded] = useState(false);
  const [submittedReviews, setSubmittedReviews] = useState<Array<ReviewSubmission & { id: string; date: string }>>([]);

  useEffect(() => {
    if (product) {
      const first = product.variations.find((v) => v.stock_quantity > 0) ?? null;
      setVariationId(first ? first.id : null);
      setQty(1);
      setActiveImage(0);
      setSubmittedReviews([]);
    }
  }, [product?.id]);

  const variation = product?.variations.find((v) => v.id === variationId);
  const maxQty = variation?.stock_quantity ?? 0;
  const fav = product ? isWishlisted(product.id) : false;
  const off = product ? discountPercent(product.price, product.old_price) : null;
  const productReviews = useMemo(
    () => (product ? getProductReviews(product.id) : []),
    [product?.id]
  );
  const visibleReviews = [
    ...productReviews.map((review) => ({
      id: `existing-${review.id}`,
      author: review.author,
      rating: review.rating,
      comment: review.comment,
      date: review.date,
    })),
    ...submittedReviews.map((review) => ({
      id: review.id,
      author: review.reviewerName,
      rating: review.rating,
      comment: review.comment,
      date: review.date,
    })),
  ];

  const handleReviewSubmit = (review: ReviewSubmission) => {
    setSubmittedReviews((current) => [
      { ...review, id: `local-${Date.now()}-${current.length}`, date: 'الآن' },
      ...current,
    ]);
  };

  if (!product) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-5 pt-24 text-center">
        <h1 className="font-cairo text-2xl font-bold text-charcoal">
          المنتج غير موجود
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          يبدو أن هذه الصفحة غير متاحة أو تم حذف المنتج
        </p>
        <Link
          href="/shop"
          className="mt-6 rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-ivory"
        >
          العودة إلى المتجر
        </Link>
      </div>
    );
  }

  const specSections = [
    { key: 'fabric', title: 'التفاصيل والقماش', body: product.specs.fabric },
    { key: 'care', title: 'العناية', body: product.specs.care },
    { key: 'shipping', title: 'الشحن والتوصيل', body: product.specs.shipping },
    { key: 'origin', title: 'الأصل', body: product.specs.origin },
  ];

  const handleAdd = () => {
    if (!variation) return;
    addToCart(product.id, variation.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 md:pb-0 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" className="hover:text-champagne-dark">
          الرئيسية
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-champagne-dark">
          المتجر
        </Link>
        <span>/</span>
        <span className="font-bold text-charcoal">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="flex gap-3 sm:flex-col">
            {product.images.map((image, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                aria-label={`صورة ${i + 1}`}
                className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all sm:h-24 sm:w-20 ${
                  activeImage === i
                    ? 'border-champagne'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
          <div className="relative flex-1 overflow-hidden rounded-3xl bg-secondary">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={product.images[activeImage]}
                alt={product.title}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="aspect-[3/4] w-full object-cover"
              />
            </AnimatePresence>
            {off && (
              <span className="absolute right-4 top-4 rounded-full bg-destructive px-3 py-1.5 text-xs font-bold text-white shadow">
                خصم {off}٪
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div>
          <FadeInUp>
            <h1 className="font-cairo text-2xl font-extrabold leading-snug text-charcoal sm:text-3xl">
              {product.title}
            </h1>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.round(product.rating)
                        ? 'fill-champagne text-champagne'
                        : 'text-border'
                    }`}
                  />
                ))}
              </span>
              <span className="font-bold text-charcoal">
                {product.rating.toLocaleString('ar-EG')}
              </span>
              <span className="text-muted-foreground">
                ({product.reviews_count.toLocaleString('ar-EG')} تقييم)
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-cairo text-3xl font-extrabold text-champagne-dark">
                {formatPrice(product.price)}
              </span>
              {product.old_price && (
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.old_price)}
                </span>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {product.description}
            </p>
          </FadeInUp>

          {/* Variation picker */}
          <div className="mt-7">
            <p className="mb-2.5 text-sm font-bold text-charcoal">
              اختاري المقاس واللون
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.variations.map((v) => {
                const selected = v.id === variationId;
                const out = v.stock_quantity === 0;
                return (
                  <button
                    key={v.id}
                    disabled={out}
                    onClick={() => {
                      setVariationId(v.id);
                      setQty(1);
                    }}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors ${
                      selected
                        ? 'border-champagne bg-champagne text-white'
                        : out
                          ? 'cursor-not-allowed border-border text-muted-foreground line-through'
                          : 'border-border text-charcoal hover:border-champagne'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/10"
                      style={{ backgroundColor: v.color_hex }}
                    />
                    مقاس {v.size} — {v.color_name}
                  </button>
                );
              })}
            </div>
            {variation && (
              <p
                className={`mt-3 flex items-center gap-1.5 text-xs font-bold ${
                  variation.stock_quantity > 0
                    ? 'text-green-700'
                    : 'text-destructive'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    variation.stock_quantity > 0
                      ? 'bg-green-600'
                      : 'bg-destructive'
                  }`}
                />
                {variation.stock_quantity > 0
                  ? `متوفر في المخزون (${variation.stock_quantity.toLocaleString('ar-EG')} قطعة)`
                  : 'نفذت الكمية — اختاري مقاساً آخر'}
              </p>
            )}
          </div>

          {/* Qty + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-4 rounded-full border border-border bg-card px-4 py-3">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="تقليل الكمية"
                className="text-charcoal hover:text-champagne-dark"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-6 text-center font-cairo text-base font-bold">
                {qty.toLocaleString('ar-EG')}
              </span>
              <button
                onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                disabled={qty >= maxQty}
                aria-label="زيادة الكمية"
                className="text-charcoal hover:text-champagne-dark disabled:opacity-30"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              disabled={!variation || maxQty === 0}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white shadow-warm transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-56 ${
                added ? 'bg-green-700' : 'bg-charcoal'
              }`}
            >
              {added ? (
                <>
                  <Check className="h-5 w-5" /> تمت الإضافة
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5" /> أضيفي إلى السلة
                </>
              )}
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="أضيفي إلى المفضلة"
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                fav
                  ? 'border-champagne bg-champagne text-white'
                  : 'border-border text-charcoal hover:border-champagne hover:text-champagne-dark'
              }`}
            >
              <Heart className={`h-5 w-5 ${fav ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Specs accordion */}
          <div className="mt-9 divide-y divide-border rounded-2xl border border-border bg-card">
            {specSections.map((s) => {
              const open = openAccordion === s.key;
              return (
                <div key={s.key}>
                  <button
                    onClick={() => setOpenAccordion(open ? null : s.key)}
                    className="flex w-full items-center justify-between px-5 py-4 text-right"
                  >
                    <span className="font-cairo text-sm font-bold text-charcoal">
                      {s.title}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-muted-foreground">
                          {s.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-20">
        <FadeInUp>
          <h2 className="mb-8 font-cairo text-2xl font-extrabold text-charcoal">
            تقييمات العميلات
          </h2>
        </FadeInUp>
        {visibleReviews.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground sm:p-10">
            لا توجد تقييمات بعد — كوني أول من يشاركنا رأيها
          </p>
        ) : (
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review) => (
              <StaggerItem
                key={review.id}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="min-w-0 break-words font-cairo text-sm font-bold text-charcoal">
                    {review.author}
                  </span>
                  <span className="flex shrink-0 items-center gap-0.5" aria-label={`التقييم ${review.rating} من ٥`}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 ${
                          i < review.rating
                            ? 'fill-champagne text-champagne'
                            : 'text-border'
                        }`}
                      />
                    ))}
                  </span>
                </div>
                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
                  {review.comment}
                </p>
                <p className="mt-3 text-xs text-muted-foreground">{review.date}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
        <div className="mt-6">
          <ProductReviewForm onSubmit={handleReviewSubmit} />
        </div>
      </section>

      {/* Related */}
      <section className="mt-20">
        <FadeInUp viewport={{ once: true, amount: 'some' }}>
          <h2 className="mb-8 font-cairo text-2xl font-extrabold text-charcoal">
            قد يعجبك أيضاً
          </h2>
        </FadeInUp>
        <StaggerContainer
          className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4"
          viewport={{ once: true, amount: 'some' }}
        >
          {products
            .filter((p) => p.id !== product.id && p.category_id === product.category_id)
            .slice(0, 4)
            .map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
