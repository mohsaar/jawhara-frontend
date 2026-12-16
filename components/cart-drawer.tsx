'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/store-context';
import { formatPrice } from '@/lib/mock-data';

export default function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cartDetails,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    cartCount,
  } = useStore();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-charcoal/45 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 500, damping: 42 }}
            className="fixed inset-y-0 left-0 z-[85] flex w-full max-w-md flex-col bg-ivory shadow-warm-lg"
            role="dialog"
            aria-label="سلة التسوق"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="flex items-center gap-2 font-cairo text-lg font-bold text-charcoal">
                <ShoppingBag className="h-5 w-5 text-champagne-dark" />
                سلة التسوق
                {cartCount > 0 && (
                  <span className="rounded-full bg-champagne/15 px-2 py-0.5 text-xs font-bold text-champagne-dark">
                    {cartCount}
                  </span>
                )}
              </h2>
              <button
                onClick={closeCart}
                aria-label="إغلاق"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cartDetails.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
                  <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                </span>
                <p className="font-cairo text-base font-bold text-charcoal">
                  سلتك فارغة
                </p>
                <p className="text-sm text-muted-foreground">
                  اكتشفي تشكيلتنا الراقية وأضيفي لمساتك المفضلة
                </p>
                <Link
                  href="/shop"
                  prefetch
                  onClick={closeCart}
                  className="rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-ivory transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  تسوّقي الآن
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {cartDetails.map(({ item, product, variation }) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      className="flex gap-3 rounded-2xl border border-border bg-card p-3"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.title}
                        width={80}
                        height={96}
                        sizes="80px"
                        className="h-24 w-20 rounded-xl object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${product.id}`}
                            prefetch
                            onClick={closeCart}
                            className="text-sm font-bold leading-snug text-charcoal hover:text-champagne-dark"
                          >
                            {product.title}
                          </Link>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            aria-label="إزالة"
                            className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          المقاس: {variation.size} · اللون: {variation.color_name}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-border px-1.5 py-1">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label="تقليل"
                              className="rounded-full p-1 text-charcoal hover:bg-secondary"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-5 text-center text-sm font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              disabled={item.quantity >= variation.stock_quantity}
                              aria-label="زيادة"
                              className="rounded-full p-1 text-charcoal hover:bg-secondary disabled:opacity-30"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-champagne-dark">
                            {formatPrice(product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="border-t border-border bg-card px-6 py-5">
                  <div className="mb-1 flex items-center justify-between text-sm text-muted-foreground">
                    <span>المجموع الفرعي</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="mb-1 flex items-center justify-between text-sm text-green-700">
                      <span>الخصم</span>
                      <span>- {formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between border-t border-border pt-3 font-cairo text-base font-bold text-charcoal">
                    <span>الإجمالي</span>
                    <span className="text-champagne-dark">
                      {formatPrice(subtotal - discount)}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <Link
                      href="/cart"
                      prefetch
                      onClick={closeCart}
                      className="rounded-full border border-charcoal/20 px-4 py-3 text-center text-sm font-bold text-charcoal transition-colors hover:bg-secondary"
                    >
                      عرض السلة
                    </Link>
                    <Link
                      href="/checkout"
                      prefetch
                      onClick={closeCart}
                      className="rounded-full bg-charcoal px-4 py-3 text-center text-sm font-bold text-ivory transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      إتمام الشراء
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
