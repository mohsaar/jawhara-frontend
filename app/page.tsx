'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Gift,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { categories, formatNumber, products, type Product } from '@/lib/mock-data';
import ProductCard from '@/components/product-card';
import QuickViewModal from '@/components/quick-view-modal';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion-primitives';

const heroImage =
  'https://images.pexels.com/photos/25355739/pexels-photo-25355739.jpeg?auto=compress&cs=tinysrgb&w=1920';

const trustItems = [
  { icon: Truck, title: 'شحن سريع', text: 'لكل المحافظات خلال أيام' },
  { icon: ShieldCheck, title: 'دفع آمن', text: 'حماية كاملة لبياناتك' },
  { icon: RotateCcw, title: 'إرجاع مرن', text: 'خلال ١٤ يوماً من الاستلام' },
  { icon: Gift, title: 'تغليف فاخر', text: 'تغليف هدايا مجاني' },
];

export default function Home() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const trending = products.slice(0, 8);

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImage}
            alt="تشكيلة الجوهرة الراقية"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-charcoal/90 via-charcoal/65 to-charcoal/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/45" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-white/10 px-4 py-2 backdrop-blur"
          >
            <Sparkles className="h-4 w-4 text-champagne" />
            <span className="text-sm font-medium text-ivory">
              أزياء وطرح ومجوهرات وعناية — اختيارات الجوهرة
            </span>
          </motion.div>

          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="font-cairo text-4xl font-extrabold leading-[1.25] text-ivory sm:text-5xl lg:text-6xl"
            >
              الجمال يبدأ من
              <span className="text-gradient-champagne"> تفاصيلك</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg"
            >
              أزياء وطرح ومنتجات أطفال، ومجوهرات وإكسسوارات، وعناية وعطور —
              اختيارات أنيقة لتفاصيل يومك.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/shop"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-champagne-gradient px-8 py-4 text-base font-bold text-white shadow-warm transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
              >
                تسوّقي التشكيلة
                <ArrowLeft className="h-5 w-5 transition-transform duration-150 group-hover:-translate-x-1" />
              </Link>
              <Link
                href="/shop?category=accessories"
                className="inline-flex items-center justify-center rounded-full border border-ivory/40 bg-white/10 px-8 py-4 text-base font-bold text-ivory backdrop-blur transition-colors duration-150 hover:border-champagne hover:text-champagne"
              >
                الإكسسوارات والمجوهرات
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-ivory/40 p-1.5">
            <motion.span
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="h-2 w-1 rounded-full bg-champagne"
            />
          </div>
        </motion.div>
      </section>

      {/* ===== Trust bar ===== */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 sm:grid-cols-4 lg:px-8">
          {trustItems.map((item, i) => (
            <FadeInUp key={item.title} delay={i * 0.08} className="flex items-center gap-3">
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
        <FadeInUp className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-champagne/40 bg-champagne/10 px-4 py-1.5 text-xs font-bold text-champagne-dark">
            تصنيفاتنا
          </span>
          <h2 className="font-cairo text-3xl font-extrabold text-charcoal sm:text-4xl">
            تسوّقي حسب التصنيف
          </h2>
        </FadeInUp>

        <nav aria-label="تصفحي التصنيفات" className="mb-6 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 lg:justify-center">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/shop?category=${cat.id}`} className="shrink-0 snap-start rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-charcoal transition-colors hover:border-champagne hover:text-champagne-dark">
              {cat.name}
            </Link>
          ))}
        </nav>

        <StaggerContainer className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
          {categories.map((cat) => (
            <StaggerItem key={cat.id} className="w-[72%] shrink-0 snap-start sm:w-[48%] md:w-auto">
              <Link
                href={`/shop?category=${cat.id}`}
                className="group relative block overflow-hidden rounded-3xl"
              >
                <div className="aspect-[3/4]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.image}
                    alt={cat.name}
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

      {/* ===== Trending products ===== */}
      <section className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <FadeInUp className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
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
          </FadeInUp>

          <StaggerContainer className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-5 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
            {trending.map((product) => (
              <StaggerItem key={product.id} className="w-[72%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                <ProductCard product={product} onQuickView={setQuickView} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===== Editorial banner ===== */}
      <section className="relative overflow-hidden bg-charcoal py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8">
          <FadeInUp>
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
            <div className="mt-8 flex flex-wrap items-center gap-8">
              {[
                { value: formatNumber(25), label: 'عاماً من الخبرة' },
                { value: `+${formatNumber(12000)}`, label: 'عميلة سعيدة' },
                { value: formatNumber(4.9), label: 'متوسط التقييم' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-cairo text-2xl font-extrabold text-champagne">
                    {stat.value}
                    {stat.label === 'متوسط التقييم' && (
                      <Star className="mr-1 inline h-4 w-4 fill-champagne" />
                    )}
                  </p>
                  <p className="mt-1 text-xs text-ivory/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeInUp>

          <FadeInUp delay={0.15} className="relative hidden lg:block">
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

      {/* ===== Newsletter ===== */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <FadeInUp>
          <div className="relative overflow-hidden rounded-[2rem] border border-champagne/25 bg-gradient-to-l from-champagne/15 via-card to-card p-10 text-center sm:p-14">
            <Sparkles className="mx-auto mb-4 h-8 w-8 text-champagne-dark" />
            <h2 className="font-cairo text-2xl font-extrabold text-charcoal sm:text-3xl">
              انضمي إلى نادي الجوهرة
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              كوني أول من يعرف عن التشكيلات الجديدة والعروض الحصرية — مع خصم
              ١٠٪ على أول طلب باستخدام كود <strong>JAWHARA10</strong>
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="بريدك الإلكتروني"
                className="h-12 flex-1 rounded-full border border-border bg-ivory px-5 text-sm outline-none transition-colors focus:border-champagne"
              />
              <button
                type="submit"
                className="h-12 rounded-full bg-charcoal px-8 text-sm font-bold text-ivory transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                اشتراك
              </button>
            </form>
          </div>
        </FadeInUp>
      </section>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </>
  );
}
