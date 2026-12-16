'use client';

import { memo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/context/store-context';
import { discountPercent, formatPrice, type Product } from '@/lib/mock-data';

function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
}) {
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const fav = isWishlisted(product.id);
  const off = discountPercent(product.price, product.old_price);
  const firstVar = product.variations.find((v) => v.stock_quantity > 0);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
        <Link
          href={`/products/${product.id}`}
          prefetch
          aria-label={product.title}
          className="absolute inset-0"
        >
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              aria-hidden
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          {off && (
            <span className="rounded-full bg-destructive px-2.5 py-1 text-[11px] font-bold text-white shadow">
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
        <div className="absolute left-3 top-3 flex flex-col gap-2 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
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
        </div>

        {/* Quick add and quick view */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-0 items-center gap-2 opacity-100 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => firstVar && addToCart(product.id, firstVar.id)}
            disabled={!firstVar}
            className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-charcoal/90 py-2.5 text-xs font-bold text-ivory backdrop-blur disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="truncate">{firstVar ? 'إضافة سريعة إلى السلة' : 'نفذت الكمية'}</span>
          </button>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`عرض سريع: ${product.title}`}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/40 bg-white/90 px-3 py-2.5 text-xs font-bold text-charcoal backdrop-blur transition-colors hover:border-champagne hover:text-champagne-dark"
            >
              <Eye className="h-4 w-4" />
              <span>عرض سريع</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/products/${product.id}`}
          className="font-cairo text-sm font-bold leading-snug text-charcoal transition-colors hover:text-champagne-dark sm:text-base"
        >
          {product.title}
        </Link>
        <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
          <span className="text-champagne-dark">★</span>
          <span className="font-bold text-charcoal">
            {product.rating.toLocaleString('ar-EG')}
          </span>
          <span>({product.reviews_count.toLocaleString('ar-EG')})</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-tajawal text-base font-bold text-champagne-dark">
            {formatPrice(product.price)}
          </span>
          {product.old_price && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.old_price)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default memo(ProductCard);
