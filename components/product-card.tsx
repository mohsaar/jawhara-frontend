'use client';

import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/context/store-context';
import { discountPercent, formatPrice, type Product } from '@/lib/mock-data';

export default function ProductCard({
  product,
  onQuickView,
  animateHover = true,
  imageLoading = 'eager',
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
  animateHover?: boolean;
  imageLoading?: 'eager' | 'lazy';
}) {
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const fav = isWishlisted(product.id);
  const off = discountPercent(product.price, product.old_price);
  const firstVar = product.variations.find((v) => v.stock_quantity > 0);

  return (
    <motion.div
      whileHover={animateHover ? { y: -4 } : undefined}
      transition={animateHover ? { type: 'spring', stiffness: 260, damping: 24 } : undefined}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <Link href={`/products/${product.id}`} aria-label={product.title}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.title}
            loading={imageLoading}
            decoding={imageLoading === 'lazy' ? 'async' : undefined}
            className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-105"
          />
          {product.images[1] && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={product.images[1]}
              alt=""
              aria-hidden
              loading={imageLoading}
              decoding={imageLoading === 'lazy' ? 'async' : undefined}
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          {off && (
            <span className="rounded-full bg-champagne px-2.5 py-1 text-xs font-bold text-white shadow">
              خصم {off}٪
            </span>
          )}
          {product.is_new && (
            <span className="rounded-full bg-charcoal px-2.5 py-1 text-[11px] font-bold text-ivory shadow">
              جديد
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="absolute left-2 top-2 flex flex-col gap-1.5 opacity-100 transition-opacity duration-200 md:left-3 md:top-3 md:gap-2 md:opacity-0 md:group-hover:opacity-100">
          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label="أضيفي إلى المفضلة"
            className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition-colors ${
              fav
                ? 'border-champagne bg-champagne text-white'
                : 'border-white/40 bg-white/80 text-charcoal hover:border-champagne hover:text-champagne-dark'
            }`}
          >
            <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              aria-label="عرض سريع"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/80 text-charcoal backdrop-blur transition-colors hover:border-champagne hover:text-champagne-dark"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>

      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <Link
          href={`/products/${product.id}`}
          className="font-cairo text-sm font-bold leading-snug text-charcoal transition-colors hover:text-champagne-dark sm:text-base"
        >
          {product.title}
        </Link>
        <div className="mt-1.5 flex items-center gap-1 text-sm text-muted-foreground">
          <span className="text-champagne-dark">★</span>
          <span className="font-bold text-charcoal">
            {product.rating.toLocaleString('ar-EG')}
          </span>
          <span>({product.reviews_count.toLocaleString('ar-EG')})</span>
        </div>
        <div className="mt-2 flex flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
          <span className="font-tajawal text-sm font-bold text-champagne-dark sm:text-base">
            {formatPrice(product.price)}
          </span>
          {product.old_price && (
            <span className="text-xs text-muted-foreground line-through sm:text-sm">
              {formatPrice(product.old_price)}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => firstVar && addToCart(product.id, firstVar.id)}
          disabled={!firstVar}
          aria-label={firstVar ? `إضافة ${product.title} إلى السلة` : `${product.title} نفذ من المخزون`}
          className="mt-3 flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-secondary/70 px-2 text-xs font-bold text-charcoal transition-colors hover:border-champagne hover:bg-champagne/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
        >
          <ShoppingBag className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{firstVar ? 'إضافة للسلة' : 'نفذت الكمية'}</span>
        </button>
      </div>
    </motion.div>
  );
}
