'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { products, type Product } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import QuickViewModal from '@/components/quick-view-modal';
import { StaggerContainer, StaggerItem } from '@/components/motion-primitives';

const homeViewport = { once: true, amount: 'some' } as const;

export default function HomeTrendingProducts() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const trending = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews_count - a.reviews_count)
    .slice(0, 4);

  return (
    <>
      <section className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:mb-12 sm:flex-row sm:items-end sm:gap-4">
            <div>
              <span className="mb-3 inline-block rounded-full border border-champagne/40 bg-champagne/10 px-4 py-1.5 text-xs font-bold text-champagne-dark">
                الأكثر رواجاً
              </span>
              <h2 className="font-cairo text-3xl font-extrabold text-charcoal sm:text-4xl">
                قطع مختارة بعناية
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-5 py-2.5 text-sm font-bold text-charcoal transition-colors hover:border-champagne hover:text-champagne-dark"
            >
              عرض الكل
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>

          <StaggerContainer
            viewport={homeViewport}
            stagger={0.02}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-5 pb-4 touch-pan-x sm:gap-5 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4"
          >
            {trending.map((product) => (
              <StaggerItem
                key={product.id}
                distance={8}
                duration={0.16}
                className="w-[72%] shrink-0 snap-start sm:w-[46%] md:w-auto"
              >
                <ProductCard
                  product={product}
                  onQuickView={setQuickView}
                  animateHover={false}
                  imageLoading="lazy"
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </>
  );
}
