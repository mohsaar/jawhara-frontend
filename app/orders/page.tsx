'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Package, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/store-context';
import { formatPrice } from '@/lib/mock-data';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion-primitives';
import { OrdersRouteSkeleton } from '@/components/route-skeletons';

const statusStyles: Record<string, string> = {
  'قيد المعالجة': 'bg-secondary text-espresso border-border',
  'قيد التجهيز': 'bg-secondary text-charcoal border-border',
  'تم الشحن': 'bg-secondary text-charcoal border-border',
  'تم التوصيل': 'bg-green-50 text-green-800 border-green-200',
};

export default function OrdersPage() {
  const { orders, hydrated } = useStore();

  if (!hydrated) return <OrdersRouteSkeleton />;

  if (orders.length === 0) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 pt-24 text-center">
        <span className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-secondary">
          <Package className="h-10 w-10 text-muted-foreground" />
        </span>
        <h1 className="font-cairo text-2xl font-bold text-charcoal">
          لا توجد طلبات بعد
        </h1>
        <p className="mt-3 max-w-sm text-sm text-muted-foreground">
          عند إتمام أول طلب ستظهر تفاصيله وحالته هنا
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-charcoal px-8 py-3.5 text-sm font-bold text-ivory transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          <ShoppingBag className="h-4 w-4" />
          ابدئي التسوق
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24 pt-28 lg:px-8">
      <FadeInUp className="mb-10">
        <h1 className="font-cairo text-3xl font-extrabold text-charcoal">
          طلباتي
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {orders.length.toLocaleString('ar-EG')} طلب
        </p>
      </FadeInUp>

      <StaggerContainer className="space-y-5">
        {orders.map((order) => (
          <StaggerItem
            key={order.id}
            className="overflow-hidden rounded-3xl border border-border bg-card shadow-warm"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/40 px-5 py-4">
              <div>
                <p className="font-cairo text-sm font-bold text-charcoal" dir="ltr">
                  {order.id}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString('ar-EG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-bold ${
                  statusStyles[order.status] ??
                  'border-border bg-secondary text-charcoal'
                }`}
              >
                {order.status}
              </span>
            </div>

            {/* Items */}
            <div className="space-y-3 px-5 py-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={48}
                    height={64}
                    sizes="48px"
                    className="h-16 w-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-charcoal">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      المقاس: {item.size} · اللون: {item.color_name} · الكمية:{' '}
                      {item.quantity.toLocaleString('ar-EG')}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-champagne-dark">
                    {formatPrice(item.unit_price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals + shipping */}
            <div className="flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="text-xs leading-relaxed text-foreground/80">
                <p className="font-bold text-charcoal">
                  {order.shipping.full_name}
                </p>
                <p dir="ltr" className="text-right">
                  {order.shipping.phone}
                </p>
                <p>
                  {order.shipping.governorate}، {order.shipping.address}
                </p>
                <p className="mt-1.5 font-medium text-foreground/80">
                  {order.payment_method === 'cod'
                    ? 'الدفع عند الاستلام'
                    : 'بطاقة بنكية'}{' '}
                  ·{' '}
                  {order.shipping_method === 'standard'
                    ? 'توصيل قياسي'
                    : 'توصيل سريع'}
                </p>
              </div>
              <div className="text-sm">
                {order.discount > 0 && (
                  <p className="flex justify-between gap-6 text-green-700 sm:justify-end">
                    <span>الخصم</span>
                    <span>- {formatPrice(order.discount)}</span>
                  </p>
                )}
                <p className="flex justify-between gap-6 text-muted-foreground sm:justify-end">
                  <span>الشحن</span>
                  <span>{formatPrice(order.shipping_cost)}</span>
                </p>
                <p className="mt-1 flex justify-between gap-6 font-cairo text-base font-bold text-charcoal sm:justify-end">
                  <span>الإجمالي</span>
                  <span className="text-champagne-dark">
                    {formatPrice(order.total)}
                  </span>
                </p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
