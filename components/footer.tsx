import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

const shopLinks = [
  { label: 'أزياء وطرح', href: '/shop?category=scarves' },
  { label: 'منتجات أطفال', href: '/shop?category=children' },
  { label: 'مجوهرات وإكسسوارات', href: '/shop?category=accessories' },
  { label: 'عناية وعطور', href: '/shop?category=care' },
];

const serviceLinks = [
  { label: 'كل المنتجات', href: '/shop' },
  { label: 'طلباتي', href: '/orders' },
  { label: 'المفضلة', href: '/wishlist' },
  { label: 'سلة التسوق', href: '/cart' },
  { label: 'تسجيل الدخول', href: '/login' },
  { label: 'إنشاء حساب', href: '/register' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-12 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-12 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" aria-label="الجوهرة | Jawhara - الرئيسية" className="mb-4 inline-flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full border border-champagne/60 bg-champagne/10 font-cairo text-xl font-bold text-champagne">
                ج
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-cairo text-xl font-bold text-ivory">الجوهرة</span>
                <span className="font-tajawal text-sm font-medium tracking-wide text-champagne-light">Jawhara</span>
              </span>
            </Link>
            <p className="max-w-sm text-[15px] leading-relaxed text-ivory/90">
              أزياء وطرح ومنتجات أطفال، ومجوهرات وإكسسوارات، وعناية وعطور — اختيارات أنيقة لكل يوم.
            </p>
          </div>

          <nav aria-label="تسوّقي حسب الفئة">
            <h2 className="mb-4 font-cairo text-base font-bold text-ivory">تسوّقي حسب الفئة</h2>
            <ul className="flex flex-col gap-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[15px] leading-relaxed text-ivory/90 transition-colors hover:text-champagne-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="روابط مفيدة">
            <h2 className="mb-4 font-cairo text-base font-bold text-ivory">روابط مفيدة</h2>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[15px] leading-relaxed text-ivory/90 transition-colors hover:text-champagne-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-1">
            <h2 className="mb-4 font-cairo text-base font-bold text-ivory">تواصلي معنا</h2>
            <ul className="flex flex-col gap-4 text-[15px] leading-relaxed text-ivory/90">
              <li className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-champagne-light" aria-hidden="true" />
                <a
                  href="https://wa.me/201025859100"
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  aria-label="تواصلي عبر واتساب على الرقم +20 10 25859100"
                  className="transition-colors hover:text-champagne-light"
                >
                  +20 10 25859100
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 shrink-0 text-champagne-light" aria-hidden="true" />
                <a
                  href="mailto:jawhara.care.eg@gmail.com"
                  dir="ltr"
                  className="break-all transition-colors hover:text-champagne-light"
                >
                  jawhara.care.eg@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-champagne-light" aria-hidden="true" />
                <p>قرية الجزائر، الدقهلية (بالقرب من جمصة) — توصيل وشحن في المنصورة وبلقاس</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-ivory/20 pt-5 text-sm text-ivory/85 sm:flex-row">
          <p>© ٢٠٢٦ الجوهرة | Jawhara — جميع الحقوق محفوظة</p>
          <p>اختيارات أنيقة لكل يوم</p>
        </div>
      </div>
    </footer>
  );
}
