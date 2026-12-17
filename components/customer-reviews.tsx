import Link from 'next/link';
import { ArrowLeft, Star } from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  getCategory,
  getProduct,
  getWeeklyFeaturedReviews,
  products,
} from '@/lib/mock-data';
import { FadeInUp } from '@/components/motion-primitives';

const reviewsViewport = { once: true, amount: 'some' } as const;

function getReviewDestination(
  productId: number | null,
  productTitle: string,
  categorySlug: string | null,
) {
  const product =
    (productId === null ? undefined : getProduct(productId)) ??
    products.find((item) => item.title.trim() === productTitle.trim());
  if (product) {
    return { href: `/products/${product.id}`, label: 'تفاصيل المنتج', title: product.title };
  }

  const category = categorySlug === null ? undefined : getCategory(categorySlug);
  if (category) {
    return {
      href: `/shop?category=${encodeURIComponent(category.id)}`,
      label: 'تصفحي التصنيف',
      title: category.name,
    };
  }

  return { href: '/shop', label: 'تصفحي المتجر', title: null };
}

export default function CustomerReviews() {
  const featuredReviews = getWeeklyFeaturedReviews(CUSTOMER_REVIEWS);

  return (
    <FadeInUp
      className="bg-background py-16 sm:py-20"
      viewport={reviewsViewport}
      distance={18}
      duration={0.3}
    >
      <section aria-labelledby="customer-reviews-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <FadeInUp
          viewport={reviewsViewport}
          distance={18}
          duration={0.3}
          className="mb-8 text-center sm:mb-10"
        >
          <p className="mb-2 text-sm font-bold text-champagne-dark">من عميلات الجوهرة</p>
          <h2 id="customer-reviews-title" className="font-cairo text-3xl font-extrabold text-charcoal sm:text-4xl">
            آراء عميلاتنا
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            تجارب حقيقية من عميلات الجوهرة.
          </p>
        </FadeInUp>

        <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {featuredReviews.map((review, index) => {
            const destination = getReviewDestination(
              review.productId,
              review.productTitle,
              review.categorySlug,
            );

            return (
            <FadeInUp
              key={review.id}
              viewport={reviewsViewport}
              distance={18}
              duration={0.3}
              delay={index * 0.04}
              className="h-full"
            >
              <Link
                href={destination.href}
                dir="rtl"
                className="group flex h-full min-h-64 flex-col rounded-2xl border border-border bg-card p-5 text-right shadow-[0_12px_30px_-26px_rgba(28,25,23,0.38)] transition-shadow hover:shadow-[0_16px_34px_-24px_rgba(28,25,23,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-dark focus-visible:ring-offset-2 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-champagne/25 bg-champagne/10 font-cairo text-sm font-bold text-champagne-dark">
                      {review.reviewerName.slice(0, 1)}
                    </span>
                    <p className="truncate font-cairo text-sm font-bold text-charcoal">
                      {review.reviewerName}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-champagne-dark" dir="ltr">
                    <bdi>{review.rating.toFixed(1)}</bdi>
                    <span aria-hidden="true" className="inline-flex gap-0.5">
                      {Array.from({ length: 5 }, (_, starIndex) => (
                        <Star key={starIndex} className="size-3 fill-current" />
                      ))}
                    </span>
                  </span>
                </div>

                <blockquote dir="rtl" className="mt-5 min-h-24 flex-1 break-words text-right text-sm leading-relaxed text-charcoal/85 line-clamp-4">
                  “{review.comment}”
                </blockquote>

                <span className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs font-semibold text-champagne-dark">
                  <span className="truncate">{destination.title ?? review.productTitle}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 transition-transform group-hover:-translate-x-0.5">
                    {destination.label}
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </FadeInUp>
            );
          })}
        </div>
      </div>
      </section>
    </FadeInUp>
  );
}
