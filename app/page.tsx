import Link from 'next/link';
import {
  ArrowLeft,
  Gift,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { categories, getExperienceYears } from '@/lib/mock-data';
import CustomerReviews from '@/components/customer-reviews';
import HomeTrendingProducts from '@/components/home-trending-products';
import NewsletterSignupForm from '@/components/newsletter-signup-form';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion-primitives';

export const dynamic = 'force-dynamic';

const heroImage =
  'https://images.pexels.com/photos/25355739/pexels-photo-25355739.jpeg?auto=compress&cs=tinysrgb&w=1920';

const homeViewport = { once: true, amount: 'some' } as const;

const trustItems = [
  { icon: Truck, title: 'شحن سريع', text: 'لكل المحافظات خلال أيام' },
  { icon: ShieldCheck, title: 'دفع آمن', text: 'حماية كاملة لبياناتك' },
  { icon: RotateCcw, title: 'إرجاع مرن', text: 'خلال ١٤ يوماً من الاستلام' },
  { icon: Gift, title: 'تغليف فاخر', text: 'تغليف هدايا مجاني' },
];

export default function Home() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImage}
            alt="تشكيلة الجوهرة الراقية"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-charcoal/80 via-charcoal/50 to-charcoal/20 md:from-charcoal/95 md:via-charcoal/80 md:to-charcoal/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/15 to-transparent md:from-charcoal/75 md:via-charcoal/20" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-champagne/50 bg-charcoal/70 px-3 py-2 backdrop-blur sm:mb-6 sm:gap-2 sm:px-4">
            <Sparkles className="h-4 w-4 shrink-0 text-champagne" />
            <span className="text-xs font-medium leading-relaxed text-ivory sm:text-sm">
              أزياء وطرح ومجوهرات وعناية — اختيارات الجوهرة
            </span>
          </div>

          <div className="max-w-2xl">
            <h1 className="font-cairo text-3xl font-extrabold leading-[1.2] text-ivory sm:text-5xl sm:leading-[1.25] lg:text-6xl">
              الجمال يبدأ من تفاصيلك
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory sm:mt-5 sm:text-lg">
              أزياء وطرح ومنتجات أطفال، ومجوهرات وإكسسوارات، وعناية وعطور —
              اختيارات أنيقة لتفاصيل يومك.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:gap-3">
              <Link
                href="/shop"
                className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-champagne-gradient px-6 py-3 text-sm font-bold text-white shadow-warm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] sm:h-16 sm:px-8 sm:py-4 sm:text-base"
              >
                تسوّقي التشكيلة
                <ArrowLeft className="h-5 w-5 transition-transform duration-150 group-hover:-translate-x-1" />
              </Link>
              <Link
                href="/shop?category=accessories"
                className="inline-flex h-14 items-center justify-center rounded-full border border-ivory/80 bg-charcoal/70 px-6 py-3 text-sm font-bold text-ivory shadow-warm backdrop-blur transition-colors duration-150 hover:bg-charcoal/90 sm:h-16 sm:px-8 sm:py-4 sm:text-base"
              >
                الإكسسوارات والمجوهرات
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Trust bar ===== */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 sm:grid-cols-4 lg:px-8">
          {trustItems.map((item, i) => (
            <FadeInUp viewport={homeViewport} key={item.title} delay={i * 0.08} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-champagne/10">
                <item.icon className="h-5 w-5 text-champagne-dark" />
              </span>
              <span>
                <span className="block font-cairo text-sm font-bold text-charcoal">
                  {item.title}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {item.text}
                </span>
              </span>
            </FadeInUp>
          ))}
        </div>
      </section>

      {/* ===== Categories ===== */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <FadeInUp viewport={homeViewport} className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-champagne/40 bg-champagne/10 px-4 py-1.5 text-xs font-bold text-champagne-dark">
            تصنيفاتنا
          </span>
          <h2 className="font-cairo text-3xl font-extrabold text-charcoal sm:text-4xl">
            تسوّقي حسب التصنيف
          </h2>
        </FadeInUp>

        <nav aria-label="تصفحي التصنيفات" className="no-scrollbar mb-6 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain scroll-smooth pb-2 touch-pan-x lg:justify-center">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/shop?category=${cat.id}`} className="shrink-0 snap-start rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-charcoal transition-colors hover:border-champagne hover:text-champagne-dark">
              {cat.name}
            </Link>
          ))}
        </nav>

        <StaggerContainer viewport={homeViewport} stagger={0.025} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-5 pb-4 touch-pan-x md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {categories.map((cat) => (
            <StaggerItem key={cat.id} distance={8} duration={0.16} className="w-[72%] shrink-0 snap-start sm:w-[48%] md:w-auto">
              <Link
                href={`/shop?category=${cat.id}`}
                className="group relative block overflow-hidden rounded-3xl"
              >
                <div className="aspect-[3/4]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-right">
                  <h3 className="font-cairo text-lg font-bold text-ivory">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-ivory/75">{cat.tagline}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-champagne">
                    تسوّقي الآن
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <HomeTrendingProducts />

      {/* ===== Editorial banner ===== */}
      <section className="relative overflow-hidden bg-charcoal py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8">
          <FadeInUp viewport={homeViewport}>
            <span className="mb-4 inline-block rounded-full border border-champagne/40 bg-champagne/10 px-4 py-1.5 text-xs font-bold text-champagne">
              قصة الجوهرة
            </span>
            <h2 className="font-cairo text-3xl font-extrabold leading-snug text-ivory sm:text-4xl">
              حرفية عريقة ولمسة
              <span className="text-gradient-champagne"> معاصرة</span>
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-ivory/70">
              كل قطعة في الجوهرة تُختار بعناية، من الأزياء والطرح إلى المجوهرات
              والإكسسوارات، ومنتجات العناية والعطور. نؤمن أن الجمال الحقيقي
              يسكن في التفاصيل التي تعبّر عنك كل يوم.
            </p>
            <div className="mt-8 grid grid-cols-3 items-start gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-8">
              {[
                { value: String(getExperienceYears()), label: 'سنوات من الخبرة' },
                { value: '850+', label: 'عميلة سعيدة' },
                { value: '4.7', label: 'متوسط التقييم', rating: true },
              ].map((stat) => (
                <div key={stat.label} className="text-center sm:text-right">
                  <p className="inline-flex items-center gap-1 font-cairo text-2xl font-extrabold text-champagne" dir="ltr">
                    <bdi>{stat.value}</bdi>
                    {stat.rating && <Star className="size-4 fill-current" aria-hidden="true" />}
                  </p>
                  <p className="mt-1 text-xs text-ivory/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeInUp>

          <FadeInUp viewport={homeViewport} delay={0.15} className="relative hidden lg:block">
            <div className="overflow-hidden rounded-[2rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.pexels.com/photos/28808301/pexels-photo-28808301.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="تفاصيل من تشكيلة الجوهرة"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-[2rem] border border-champagne/30" />
          </FadeInUp>
        </div>
      </section>

      <CustomerReviews />

      {/* ===== Newsletter ===== */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <FadeInUp viewport={homeViewport}>
          <div className="relative overflow-hidden rounded-[2rem] border border-champagne/25 bg-gradient-to-l from-champagne/15 via-card to-card p-10 text-center sm:p-14">
            <Sparkles className="mx-auto mb-4 h-8 w-8 text-champagne-dark" />
            <h2 className="font-cairo text-2xl font-extrabold text-charcoal sm:text-3xl">
              انضمي إلى نادي الجوهرة
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              كوني أول من يعرف عن التشكيلات الجديدة والعروض الحصرية — مع خصم
              ١٠٪ على أول طلب باستخدام كود <strong>JAWHARA10</strong>
            </p>
            <NewsletterSignupForm />
          </div>
        </FadeInUp>
      </section>

    </>
  );
}
