'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, ShoppingBag, Star, X, Check } from 'lucide-react';
import { useStore } from '@/context/store-context';
import { formatPrice, type Product } from '@/lib/mock-data';

export default function QuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [variationId, setVariationId] = useState<number | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!product) return;
    const firstAvailable =
      product.variations.find((v) => v.stock_quantity > 0) ?? null;
    setVariationId(firstAvailable ? firstAvailable.id : null);
    setQty(1);

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose, product]);

  const variation = product?.variations.find((v) => v.id === variationId);
  const maxQty = variation?.stock_quantity ?? 0;
  const fav = product ? isWishlisted(product.id) : false;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/50 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-ivory shadow-warm-lg sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
          >
            <div className="relative aspect-[3/4] sm:aspect-auto">
              <Image
                src={product.images[0]}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="rounded-t-3xl object-cover sm:rounded-r-3xl sm:rounded-t-none sm:rounded-l-3xl"
              />
              <button
                onClick={onClose}
                aria-label="إغلاق"
                className="absolute left-3 top-3 rounded-full bg-white/90 p-2 text-charcoal shadow transition-colors hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col p-6">
              <h2 id="quick-view-title" className="font-cairo text-xl font-bold text-charcoal">
                {product.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
              <div className="mt-2 flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-champagne text-champagne" />
                <span className="font-bold text-charcoal">
                  {product.rating.toLocaleString('ar-EG')}
                </span>
                <span className="text-muted-foreground">
                  ({product.reviews_count.toLocaleString('ar-EG')} تقييم)
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-cairo text-2xl font-bold text-champagne-dark">
                  {formatPrice(product.price)}
                </span>
                {product.old_price && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(product.old_price)}
                  </span>
                )}
              </div>

              {/* Color / size selectors */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold text-charcoal">
                  {variation ? (
                    <>
                      المقاس: {variation.size} · اللون: {variation.color_name}
                    </>
                  ) : (
                    'اختاري المقاس واللون'
                  )}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variations.map((v) => {
                    const selected = v.id === variationId;
                    const out = v.stock_quantity === 0;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        disabled={out}
                        aria-pressed={selected}
                        onClick={() => setVariationId(v.id)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                          selected
                            ? 'border-champagne bg-champagne text-white'
                            : out
                              ? 'cursor-not-allowed border-border text-muted-foreground line-through'
                              : 'border-border text-charcoal hover:border-champagne'
                        }`}
                      >
                        {v.size} · {v.color_name}
                      </button>
                    );
                  })}
                </div>
                {variation && (
                  <p
                    className={`mt-2 text-xs font-bold ${
                      variation.stock_quantity > 0
                        ? 'text-green-700'
                        : 'text-destructive'
                    }`}
                  >
                    {variation.stock_quantity > 0
                      ? `متوفر في المخزون (${variation.stock_quantity.toLocaleString('ar-EG')})`
                      : 'نفذت الكمية'}
                  </p>
                )}
              </div>

              {/* Qty + actions */}
              <div className="mt-5 flex items-center gap-3">
                <div className="flex items-center gap-3 rounded-full border border-border px-3 py-2">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="تقليل"
                    className="text-charcoal hover:text-champagne-dark"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-5 text-center text-sm font-bold">
                    {qty.toLocaleString('ar-EG')}
                  </span>
                  <button
                    onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                    disabled={qty >= maxQty}
                    aria-label="زيادة"
                    className="text-charcoal hover:text-champagne-dark disabled:opacity-30"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={() => {
                    if (variation) addToCart(product.id, variation.id, qty);
                  }}
                  disabled={!variation || maxQty === 0}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-charcoal px-4 py-3 text-sm font-bold text-ivory transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBag className="h-4 w-4" />
                  أضيفي إلى السلة
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="المفضلة"
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                    fav
                      ? 'border-champagne bg-champagne text-white'
                      : 'border-border text-charcoal hover:border-champagne hover:text-champagne-dark'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
                </button>
              </div>

              {maxQty === 0 && (
                <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-destructive">
                  <Check className="hidden" /> هذا المقاس غير متوفر حالياً —
                  اختاري مقاساً آخر
                </p>
              )}

              <Link
                href={`/products/${product.id}`}
                prefetch
                className="mt-4 text-center text-xs font-bold text-champagne-dark underline-offset-4 hover:underline"
              >
                عرض التفاصيل الكاملة
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
