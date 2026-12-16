import { Skeleton } from '@/components/ui/skeleton';

function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card">
      <Skeleton className="aspect-[3/4] rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-2/5" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export function ShopRouteSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="جار تحميل المتجر"
      className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8"
    >
      <span className="sr-only">جار تحميل المتجر</span>
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-10 w-40" />
        </div>
        <Skeleton className="h-5 w-20" />
      </div>
      <div className="mb-8 rounded-3xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <Skeleton className="h-12 flex-1 rounded-full" />
          <Skeleton className="h-12 w-full rounded-full lg:w-64" />
        </div>
        <div className="mt-5 hidden border-t border-border pt-5 lg:flex lg:flex-col lg:gap-6">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-8 w-1/2" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

export function ProductRouteSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="جار تحميل المنتج"
      className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8"
    >
      <span className="sr-only">جار تحميل المنتج</span>
      <Skeleton className="mb-8 h-4 w-56" />
      <div className="grid gap-10 lg:grid-cols-2">
        <Skeleton className="aspect-[3/4] w-full rounded-3xl" />
        <div className="flex flex-col gap-5">
          <Skeleton className="h-9 w-4/5" />
          <Skeleton className="h-5 w-2/5" />
          <Skeleton className="h-9 w-1/2" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-14 w-full rounded-full" />
          <Skeleton className="h-14 w-full rounded-full" />
          <Skeleton className="h-56 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function CartRouteSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="جار تحميل السلة" className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <span className="sr-only">جار تحميل السلة</span>
      <Skeleton className="mb-10 h-10 w-48" />
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-4">
          {Array.from({ length: 2 }, (_, index) => (
            <div key={index} className="flex gap-4 rounded-3xl border border-border bg-card p-4">
              <Skeleton className="h-32 w-24 shrink-0 rounded-2xl sm:h-36 sm:w-28" />
              <div className="flex flex-1 flex-col gap-4 py-1">
                <Skeleton className="h-5 w-3/5" />
                <Skeleton className="h-3 w-2/5" />
                <Skeleton className="mt-auto h-8 w-full" />
              </div>
            </div>
          ))}
        </div>
        <Skeleton className="h-80 rounded-3xl" />
      </div>
    </div>
  );
}

export function WishlistRouteSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="جار تحميل المفضلة" className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <span className="sr-only">جار تحميل المفضلة</span>
      <Skeleton className="mb-3 h-10 w-48" />
      <Skeleton className="mb-10 h-4 w-40" />
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => <ProductCardSkeleton key={index} />)}
      </div>
    </div>
  );
}

export function OrdersRouteSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="جار تحميل الطلبات" className="mx-auto max-w-4xl px-5 pb-24 pt-28 lg:px-8">
      <span className="sr-only">جار تحميل الطلبات</span>
      <Skeleton className="mb-3 h-10 w-48" />
      <Skeleton className="mb-10 h-4 w-28" />
      <div className="flex flex-col gap-5">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-5 py-4">
              <div className="flex flex-col gap-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-3 w-32" /></div>
              <Skeleton className="h-7 w-24 rounded-full" />
            </div>
            <div className="flex items-center gap-3 px-5 py-4"><Skeleton className="h-16 w-12 rounded-lg" /><Skeleton className="h-4 flex-1" /><Skeleton className="h-4 w-20" /></div>
            <Skeleton className="h-24 rounded-none border-t border-border" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CheckoutRouteSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="جار تحميل الدفع" className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <span className="sr-only">جار تحميل الدفع</span>
      <Skeleton className="mb-10 h-10 w-48" />
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-8">
          <Skeleton className="h-80 rounded-3xl" />
          <Skeleton className="h-40 rounded-3xl" />
          <Skeleton className="h-40 rounded-3xl" />
        </div>
        <Skeleton className="h-[32rem] rounded-3xl" />
      </div>
    </div>
  );
}

export function AccountRouteSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="جار تحميل الحساب" className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 pb-24 pt-32">
      <span className="sr-only">جار تحميل الحساب</span>
      <div className="rounded-[2rem] border border-border bg-card p-8 shadow-warm sm:p-10">
        <Skeleton className="mx-auto mb-4 h-14 w-14 rounded-full" />
        <Skeleton className="mx-auto mb-3 h-7 w-48" />
        <Skeleton className="mx-auto mb-8 h-4 w-60" />
        <div className="flex flex-col gap-5"><Skeleton className="h-12 w-full rounded-xl" /><Skeleton className="h-12 w-full rounded-xl" /><Skeleton className="h-12 w-full rounded-full" /></div>
      </div>
    </div>
  );
}

export function GenericRouteSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="جار تحميل الصفحة"
      className="mx-auto min-h-[70vh] max-w-7xl px-5 pb-24 pt-28 lg:px-8"
    >
      <span className="sr-only">جار تحميل الصفحة</span>
      <Skeleton className="mb-7 h-10 w-48" />
      <Skeleton className="mb-6 h-12 w-full rounded-2xl" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-28 w-full rounded-2xl" />
        <Skeleton className="h-28 w-full rounded-2xl" />
      </div>
    </div>
  );
}
