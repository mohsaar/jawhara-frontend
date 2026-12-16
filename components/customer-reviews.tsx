import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '@/lib/mock-data';
import { FadeInUp } from '@/components/motion-primitives';

const reviewsViewport = { once: true, amount: 'some' } as const;

export default function CustomerReviews() {
  return (
    <section aria-labelledby="customer-reviews-title" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <FadeInUp viewport={reviewsViewport} className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-sm font-bold text-champagne-dark">من عميلات الجوهرة</p>
          <h2 id="customer-reviews-title" className="font-cairo text-3xl font-extrabold text-charcoal sm:text-4xl">
            آراء عميلاتنا
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            نماذج تجريبية قابلة للاستبدال بآراء عميلاتنا الحقيقية.
          </p>
        </FadeInUp>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {CUSTOMER_REVIEWS.map((review, index) => (
            <FadeInUp
              key={review.id}
              viewport={reviewsViewport}
              delay={index * 0.04}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-[0_12px_30px_-26px_rgba(28,25,23,0.38)] sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-champagne/25 bg-champagne/10 font-cairo text-sm font-bold text-champagne-dark">
                    {review.reviewer.slice(0, 1)}
                  </span>
                  <div>
                    <p className="font-cairo text-sm font-bold text-charcoal">{review.reviewer}</p>
                    <p className="text-xs text-muted-foreground">{review.city}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-champagne-dark" dir="ltr">
                  <bdi>{review.rating.toFixed(1)}</bdi>
                  <Star className="size-4 fill-current" aria-hidden="true" />
                </span>
              </div>

              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-charcoal/85">
                “{review.quote}”
              </blockquote>

              <p className="mt-5 border-t border-border pt-4 text-xs font-semibold text-champagne-dark">
                اشترت: {review.item}
              </p>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
