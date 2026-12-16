'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/context/store-context';
import { getProduct } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import { StaggerContainer, StaggerItem, FadeInUp } from '@/components/motion-primitives';
import { WishlistRouteSkeleton } from '@/components/route-skeletons';

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const items = wishlist
    .map((id) => getProduct(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (!hydrated) return <WishlistRouteSkeleton />;

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 lg:px-8">
      <FadeInUp className="mb-10">
        <h1 className="font-cairo text-3xl font-extrabold text-charcoal">
          المفضلة
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {items.length > 0
            ? `${items.length.toLocaleString('ar-EG')} قطعة تنتظرك`
            : 'احفظي هنا القطع التي أعجبتك'}
        </p>
      </FadeInUp>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-border py-24 text-center">
          <span className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </span>
          <h2 className="font-cairo text-xl font-bold text-charcoal">
            قائمة المفضلة فارغة
          </h2>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            اضغطي على أيقونة القلب في أي منتج لتحفظيه هنا وتراجعيه لاحقاً
          </p>
          <Link
            href="/shop"
            className="mt-7 rounded-full bg-charcoal px-8 py-3.5 text-sm font-bold text-ivory transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            استكشفي المتجر
          </Link>
        </div>
      ) : (
        <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {items.map((p) => (
            <StaggerItem key={p.id}>
              <ProductCard product={p} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </div>
  );
}
