'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Banknote,
  Check,
  CreditCard,
  Package,
  Tag,
  Truck,
  UserRound,
  UserPlus,
  X,
  Zap,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useStore } from '@/context/store-context';
import {
  GOVERNORATES,
  PROMO_CODES,
  SHIPPING_OPTIONS,
  formatPrice,
  type Order,
} from '@/lib/mock-data';
import { FadeInUp } from '@/components/motion-primitives';

const checkoutSchema = z.object({
  full_name: z.string().min(3, 'الاسم مطلوب (٣ أحرف على الأقل)'),
  phone: z
    .string()
    .regex(/^01[0-9]{9}$/, 'رقم هاتف مصري صحيح مطلوب (١١ رقم يبدأ بـ 01)'),
  governorate: z.string().min(1, 'اختاري المحافظة'),
  address: z.string().min(10, 'العنوان مطلوب بالتفصيل'),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const {
    cartDetails,
    subtotal,
    discount,
    discountRate,
    promoCode,
    applyPromo,
    removePromo,
    placeOrder,
  } = useStore();
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>(
    'standard'
  );
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [code, setCode] = useState('');
  const [promoError, setPromoError] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [guestCheckout, setGuestCheckout] = useState(false);
  const [saveDetails, setSaveDetails] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { governorate: '' },
  });

  const shippingCost = SHIPPING_OPTIONS[shippingMethod].cost;
  const total = subtotal - discount + shippingCost;

  const handlePromo = () => {
    if (!code.trim()) return;
    const ok = applyPromo(code);
    setPromoError(!ok);
    if (ok) setCode('');
  };

  const onSubmit = (data: CheckoutForm) => {
    const order = placeOrder(data, shippingMethod, paymentMethod);
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ===== Confirmation state =====
  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-5 pb-24 pt-32 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[2rem] border border-border bg-card p-10 text-center shadow-warm"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 220, damping: 14 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
          >
            <Check className="h-10 w-10 text-green-700" />
          </motion.span>
          <h1 className="font-cairo text-2xl font-extrabold text-charcoal">
            تم تأكيد طلبك بنجاح
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            شكراً لثقتك بالجوهرة — سنتواصل معك قريباً لتأكيد التوصيل
          </p>
          <div className="mt-7 rounded-2xl bg-secondary/70 p-5 text-sm">
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">رقم الطلب</span>
              <span className="font-bold text-charcoal" dir="ltr">
                {confirmedOrder.id}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">الإجمالي</span>
              <span className="font-bold text-champagne-dark">
                {formatPrice(confirmedOrder.total)}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted-foreground">طريقة الدفع</span>
              <span className="font-bold text-charcoal">
                {confirmedOrder.payment_method === 'cod'
                  ? 'الدفع عند الاستلام'
                  : 'بطاقة بنكية'}
              </span>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/orders"
              className="rounded-full bg-charcoal px-8 py-3.5 text-sm font-bold text-ivory transition-transform hover:scale-[1.02]"
            >
              عرض طلباتي
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-charcoal/20 px-8 py-3.5 text-sm font-bold text-charcoal transition-colors hover:bg-secondary"
            >
              مواصلة التسوق
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // ===== Empty cart =====
  if (cartDetails.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 pt-24 text-center">
        <span className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
          <Package className="h-10 w-10 text-muted-foreground" />
        </span>
        <h1 className="font-cairo text-2xl font-bold text-charcoal">
          لا يوجد ما يمكن شراؤه
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          أضيفي قطعاً إلى سلتك أولاً لتتمكني من إتمام الطلب
        </p>
        <Link
          href="/shop"
          className="mt-7 rounded-full bg-charcoal px-8 py-3.5 text-sm font-bold text-ivory"
        >
          تسوّقي الآن
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <h1 className="mb-6 font-cairo text-3xl font-extrabold text-charcoal">
        إتمام الشراء
      </h1>

      <section className="mb-8 rounded-3xl border border-champagne/30 bg-card p-6 sm:p-8" aria-labelledby="account-first-title">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-champagne/10 text-champagne-dark">
              <UserRound className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="account-first-title" className="font-cairo text-lg font-bold text-charcoal">
                تسوّقي براحة أكبر مع حسابك
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                تابعي طلباتك واحفظي بيانات التوصيل لطلباتك القادمة.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:min-w-48">
            <Link
              href="/login"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-charcoal px-5 text-sm font-bold text-ivory transition-transform hover:scale-[1.02]"
            >
              <UserRound className="h-4 w-4" aria-hidden="true" />
              تسجيل الدخول
            </Link>
            <Link
              href="/register"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-charcoal/15 px-5 text-sm font-bold text-charcoal transition-colors hover:bg-secondary"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              إنشاء حساب
            </Link>
          </div>
        </div>
        <div className="mt-6 border-t border-border pt-5">
          {!guestCheckout ? (
            <button
              type="button"
              onClick={() => setGuestCheckout(true)}
              className="min-h-11 rounded-full border border-champagne/50 px-6 text-sm font-bold text-champagne-dark transition-colors hover:bg-champagne/5"
            >
              إتمام الطلب كزائر
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold text-charcoal">المتابعة كزائرة</p>
              <button
                type="button"
                onClick={() => setGuestCheckout(false)}
                className="text-xs font-bold text-champagne-dark hover:underline"
              >
                اختيار طريقة أخرى
              </button>
            </div>
          )}
        </div>
      </section>

      {guestCheckout && <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-10 lg:grid-cols-[1fr_380px]"
      >
        <div className="space-y-8">
          {/* Shipping form */}
          <FadeInUp>
            <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <h2 className="mb-6 flex items-center gap-2 font-cairo text-lg font-bold text-charcoal">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-champagne text-xs text-white">
                  ١
                </span>
                بيانات الشحن
              </h2>
              <label className="mb-6 flex cursor-pointer items-start gap-3 rounded-2xl bg-secondary/60 p-4 text-sm leading-relaxed text-charcoal">
                <input
                  type="checkbox"
                  checked={saveDetails}
                  onChange={(event) => setSaveDetails(event.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-champagne"
                />
                <span>
                  أرغب في حفظ بياناتي وإنشاء حساب لمتابعة الطلبات بسهولة
                  <span className="mt-1 block text-xs text-muted-foreground">
                    اختياري — يمكنك إتمام الطلب كزائرة دون حفظ البيانات.
                  </span>
                </span>
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold text-charcoal">
                    الاسم بالكامل
                  </label>
                  <input
                    {...register('full_name')}
                    placeholder="مثال: سارة أحمد محمد"
                    className="h-12 w-full rounded-xl border border-border bg-ivory px-4 text-sm outline-none transition-colors focus:border-champagne"
                  />
                  {errors.full_name && (
                    <p className="mt-1.5 text-xs font-bold text-destructive">
                      {errors.full_name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-charcoal">
                    رقم الهاتف
                  </label>
                  <input
                    {...register('phone')}
                    inputMode="tel"
                    dir="ltr"
                    placeholder="01xxxxxxxxx"
                    className="h-12 w-full rounded-xl border border-border bg-ivory px-4 text-right text-sm outline-none transition-colors focus:border-champagne"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-bold text-destructive">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-charcoal">
                    المحافظة / المدينة
                  </label>
                  <select
                    {...register('governorate')}
                    className="h-12 w-full rounded-xl border border-border bg-ivory px-4 text-sm text-charcoal outline-none transition-colors focus:border-champagne"
                  >
                    <option value="">اختاري المحافظة</option>
                    {GOVERNORATES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  {errors.governorate && (
                    <p className="mt-1.5 text-xs font-bold text-destructive">
                      {errors.governorate.message}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold text-charcoal">
                    العنوان بالتفصيل
                  </label>
                  <textarea
                    {...register('address')}
                    rows={3}
                    placeholder="الحي، الشارع، رقم العمارة، الدور، علامة مميزة..."
                    className="w-full rounded-xl border border-border bg-ivory p-4 text-sm outline-none transition-colors focus:border-champagne"
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs font-bold text-destructive">
                      {errors.address.message}
                    </p>
                  )}
                </div>
              </div>
            </section>
          </FadeInUp>

          {/* Shipping method */}
          <FadeInUp delay={0.05}>
            <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <h2 className="mb-6 flex items-center gap-2 font-cairo text-lg font-bold text-charcoal">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-champagne text-xs text-white">
                  ٢
                </span>
                طريقة الشحن
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {(Object.keys(SHIPPING_OPTIONS) as Array<'standard' | 'express'>).map(
                  (key) => {
                    const opt = SHIPPING_OPTIONS[key];
                    const selected = shippingMethod === key;
                    return (
                      <button
                        type="button"
                        key={key}
                        onClick={() => setShippingMethod(key)}
                        className={`flex items-center justify-between rounded-2xl border p-4 text-right transition-colors ${
                          selected
                            ? 'border-champagne bg-champagne/5'
                            : 'border-border hover:border-champagne/50'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full ${
                              selected
                                ? 'bg-champagne text-white'
                                : 'bg-secondary text-charcoal'
                            }`}
                          >
                            {key === 'standard' ? (
                              <Truck className="h-4 w-4" />
                            ) : (
                              <Zap className="h-4 w-4" />
                            )}
                          </span>
                          <span>
                            <span className="block text-sm font-bold text-charcoal">
                              {opt.label}
                            </span>
                            <span className="block text-xs text-muted-foreground">
                              {opt.eta}
                            </span>
                          </span>
                        </span>
                        <span className="text-sm font-bold text-champagne-dark">
                          {formatPrice(opt.cost)}
                        </span>
                      </button>
                    );
                  }
                )}
              </div>
            </section>
          </FadeInUp>

          {/* Payment method */}
          <FadeInUp delay={0.1}>
            <section className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <h2 className="mb-6 flex items-center gap-2 font-cairo text-lg font-bold text-charcoal">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-champagne text-xs text-white">
                  ٣
                </span>
                طريقة الدفع
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    { key: 'cod', label: 'الدفع عند الاستلام', icon: Banknote },
                    { key: 'card', label: 'بطاقة بنكية', icon: CreditCard },
                  ] as const
                ).map((m) => {
                  const selected = paymentMethod === m.key;
                  return (
                    <button
                      type="button"
                      key={m.key}
                      onClick={() => setPaymentMethod(m.key)}
                      className={`flex items-center gap-3 rounded-2xl border p-4 text-right transition-colors ${
                        selected
                          ? 'border-champagne bg-champagne/5'
                          : 'border-border hover:border-champagne/50'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${
                          selected
                            ? 'bg-champagne text-white'
                            : 'bg-secondary text-charcoal'
                        }`}
                      >
                        <m.icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-bold text-charcoal">
                        {m.label}
                      </span>
                      {selected && <Check className="mr-auto h-4 w-4 text-champagne" />}
                    </button>
                  );
                })}
              </div>
              {paymentMethod === 'card' && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-xl bg-secondary/70 p-3.5 text-xs leading-relaxed text-muted-foreground"
                >
                  عند التأكيد سيتم تحويلك إلى بوابة الدفع الآمنة لإدخال بيانات
                  البطاقة (دفع تجريبي في هذه النسخة).
                </motion.p>
              )}
            </section>
          </FadeInUp>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="mb-5 font-cairo text-lg font-bold text-charcoal">
              ملخص الطلب
            </h2>

            <div className="mb-5 max-h-64 space-y-3 overflow-y-auto">
              {cartDetails.map(({ item, product, variation }) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="h-16 w-12 rounded-lg object-cover"
                    />
                    <span className="absolute -top-1.5 -left-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-charcoal text-[10px] font-bold text-ivory">
                      {item.quantity.toLocaleString('ar-EG')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="line-clamp-1 text-xs font-bold text-charcoal">
                      {product.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {variation.size} · {variation.color_name}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-champagne-dark">
                    {formatPrice(product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {promoCode ? (
              <div className="mb-4 flex items-center justify-between rounded-xl bg-green-50 px-3.5 py-2.5">
                <span className="flex items-center gap-2 text-xs font-bold text-green-700">
                  <Tag className="h-3.5 w-3.5" />
                  {promoCode} — خصم {PROMO_CODES[promoCode].toLocaleString('ar-EG')}٪
                </span>
                <button
                  type="button"
                  onClick={removePromo}
                  aria-label="إزالة الكود"
                  className="text-green-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="mb-4">
                <div className="flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      setPromoError(false);
                    }}
                    placeholder="كود الخصم"
                    className={`h-10 flex-1 rounded-full border bg-ivory px-3.5 text-xs outline-none focus:border-champagne ${
                      promoError ? 'border-destructive' : 'border-border'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handlePromo}
                    className="h-10 rounded-full border border-charcoal px-4 text-xs font-bold text-charcoal hover:bg-secondary"
                  >
                    تطبيق
                  </button>
                </div>
                {promoError && (
                  <p className="mt-1.5 text-[11px] font-bold text-destructive">
                    كود الخصم غير صالح
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2 border-t border-border pt-4 text-sm">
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
              <div className="flex justify-between text-muted-foreground">
                <span>الشحن ({SHIPPING_OPTIONS[shippingMethod].label})</span>
                <span>{formatPrice(shippingCost)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3 font-cairo text-lg font-bold text-charcoal">
                <span>الإجمالي</span>
                <span className="text-champagne-dark">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-charcoal py-3.5 text-sm font-bold text-ivory shadow-warm transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              تأكيد الطلب
              <ArrowLeft className="h-4 w-4" />
            </button>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              بتأكيد الطلب أنت توافقين على شروط الاستخدام وسياسة الاستبدال
            </p>
          </div>
        </aside>
      </form>}
    </div>
  );
}
