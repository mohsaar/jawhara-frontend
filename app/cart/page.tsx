'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '@/context/store-context';
import { formatPrice } from '@/lib/mock-data';
import { CartRouteSkeleton } from '@/components/route-skeletons';

export default function CartPage() {
  const {
    cartDetails,
    hydrated,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    discountRate,
    promoCode,
    applyPromo,
    removePromo,
  } = useStore();
  const [code, setCode] = useState('');
  const [promoError, setPromoError] = useState(false);

  const handlePromo = () => {
    if (!code.trim()) return;
    const ok = applyPromo(code);
    setPromoError(!ok);
    if (ok) setCode('');
  };

  if (!hydrated) return <CartRouteSkeleton />;

  if (cartDetails.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 pt-24 text-center">
        <span className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
          <ShoppingBag className="h-10 w-10 text-muted-foreground" />
        </span>
        <h1 className="font-cairo text-2xl font-bold text-charcoal">
          سلتك فارغة
        </h1>
        <p className="mt-3 max-w-sm text-sm text-muted-foreground">
          لم تضيفي أي قطع بعد — استكشفي تشكيلاتنا الراقية واختاري ما يناسب
          أناقتك
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-charcoal px-8 py-3.5 text-sm font-bold text-ivory transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          تسوّقي الآن
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <h1 className="mb-10 font-cairo text-3xl font-extrabold text-charcoal">
        سلة التسوق
      </h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <div className="space-y-4">
          {cartDetails.map(({ item, product, variation }) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-3xl border border-border bg-card p-4"
            >
              <Image
                src={product.images[0]}
                alt={product.title}
                width={112}
                height={144}
                sizes="(max-width: 640px) 96px, 112px"
                className="h-32 w-24 rounded-2xl object-cover sm:h-36 sm:w-28"
              />
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/products/${product.id}`}
                      prefetch
                      className="font-cairo text-base font-bold text-charcoal hover:text-champagne-dark sm:text-lg"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground">
                      المقاس: {variation.size} · اللون: {variation.color_name}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    aria-label="إزالة من السلة"
                    className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center gap-3 rounded-full border border-border px-2.5 py-1.5">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label="تقليل"
                      className="rounded-full p-1 text-charcoal hover:bg-secondary"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-5 text-center text-sm font-bold">
                      {item.quantity.toLocaleString('ar-EG')}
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
                  <div className="text-left">
                    <p className="font-cairo text-lg font-bold text-champagne-dark">
                      {formatPrice(product.price * item.quantity)}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {formatPrice(product.price)} للقطعة
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="mb-5 font-cairo text-lg font-bold text-charcoal">
              ملخص الطلب
            </h2>

            {/* Promo */}
            {promoCode ? (
              <div className="mb-5 flex items-center justify-between rounded-2xl bg-green-50 px-4 py-3">
                <span className="flex items-center gap-2 text-sm font-bold text-green-700">
                  <Tag className="h-4 w-4" />
                  كود {promoCode} — خصم {discountRate.toLocaleString('ar-EG')}٪
                </span>
                <button
                  onClick={removePromo}
                  aria-label="إزالة الكود"
                  className="text-green-700 hover:text-green-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="mb-5">
                <div className="flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      setPromoError(false);
                    }}
                    placeholder="كود الخصم"
                    className={`h-11 flex-1 rounded-full border bg-ivory px-4 text-sm outline-none transition-colors focus:border-champagne ${
                      promoError ? 'border-destructive' : 'border-border'
                    }`}
                  />
                  <button
                    onClick={handlePromo}
                    className="h-11 rounded-full border border-charcoal px-5 text-sm font-bold text-charcoal transition-colors hover:bg-secondary"
                  >
                    تطبيق
                  </button>
                </div>
                {promoError && (
                  <p className="mt-2 text-xs font-bold text-destructive">
                    كود الخصم غير صالح
                  </p>
                )}
                <p className="mt-2 text-[11px] text-muted-foreground">
                  جرّبي كود JAWHARA10 لخصم ١٠٪
                </p>
              </div>
            )}

            <div className="space-y-2.5 border-t border-border pt-4 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>المجموع الفرعي</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-bold text-green-700">
                  <span>الخصم</span>
                  <span>- {formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-border pt-3 font-cairo text-lg font-bold text-charcoal">
                <span>الإجمالي</span>
                <span className="text-champagne-dark">
                  {formatPrice(subtotal - discount)}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                تُحسب تكلفة الشحن في خطوة الدفع
              </p>
            </div>

            <Link
              href="/checkout"
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-charcoal py-3.5 text-sm font-bold text-ivory transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              متابعة إلى الدفع
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/shop"
              className="mt-3 block text-center text-xs font-bold text-champagne-dark hover:underline"
            >
              مواصلة التسوق
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
