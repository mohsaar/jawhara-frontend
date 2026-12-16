import Link from 'next/link';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const shopLinks = [
  { label: 'كل المنتجات', href: '/shop' },
  { label: 'إكسسوارات ومجوهرات', href: '/shop?category=accessories' },
  { label: 'طرح وشالات', href: '/shop?category=scarves' },
  { label: 'عناية وعطور', href: '/shop?category=care' },
  { label: 'منتجات أطفال', href: '/shop?category=children' },
];

const serviceLinks = [
  { label: 'طلباتي', href: '/orders' },
  { label: 'المفضلة', href: '/wishlist' },
  { label: 'سلة التسوق', href: '/cart' },
  { label: 'تسجيل الدخول', href: '/login' },
  { label: 'حساب جديد', href: '/register' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/80">
      <div className="mx-auto max-w-7xl px-5 py-16 pb-[calc(5rem+env(safe-area-inset-bottom))] lg:px-8 md:pb-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/60 bg-champagne/10 font-cairo text-lg font-bold text-champagne">
                ج
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-cairo text-lg font-bold text-ivory">
                  الجوهرة
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-champagne">
                  Jawhara
                </span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ivory/75">
              تشكيلة مختارة من الأزياء والطرح ومنتجات الأطفال، والمجوهرات والإكسسوارات، والعناية والعطور — تفاصيل جميلة لكل يوم.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="تواصل اجتماعي"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 transition-colors hover:border-champagne hover:text-champagne"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 font-cairo text-sm font-bold tracking-wide text-ivory">
              تسوّقي
            </h3>
            <ul className="space-y-2.5">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-ivory/75 transition-colors hover:text-champagne-light"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <h3 className="mb-4 font-cairo text-sm font-bold tracking-wide text-ivory">
              خدمة العملاء
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-ivory/75 transition-colors hover:text-champagne-light"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-cairo text-sm font-bold tracking-wide text-ivory">
              تواصلي معنا
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-champagne" />
                <span dir="ltr">+20 100 000 0000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-champagne" />
                <span>hello@jawhara.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-champagne" />
                <span>القاهرة — مصر، شارع الأزياء الراقية</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2.5 border-t border-ivory/15 pt-6 text-xs text-ivory/65 sm:flex-row">
          <p>© ٢٠٢٦ الجوهرة — جميع الحقوق محفوظة</p>
          <p>صُنع بعناية لأناقتك</p>
        </div>
      </div>
    </footer>
  );
}
