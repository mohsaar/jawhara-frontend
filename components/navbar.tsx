'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Search, ShoppingBag, User, Home, Store, Tags, ClipboardList, X, ArrowLeft } from 'lucide-react';
import { Command } from 'cmdk';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from '@/components/ui/drawer';
import { useStore } from '@/context/store-context';
import { formatPrice, products } from '@/lib/mock-data';

const navLinks = [
  { label: 'الرئيسية', href: '/' },
  { label: 'المتجر', href: '/shop' },
  { label: 'التصنيفات', href: '/shop?category=accessories' },
  { label: 'المفضلة', href: '/wishlist' },
  { label: 'طلباتي', href: '/orders' },
];

function NavbarContent() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [query, setQuery] = useState('');
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { cartCount, wishlist, openCart } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const isHome = pathname === '/';
  const isLight = !isHome || scrolled;
  const selectedCategory = searchParams.get('category');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setSearchOpen(false), [pathname]);

  useEffect(() => {
    if (searchOpen) window.setTimeout(() => inputRef.current?.focus(), 60);
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = query.trim()
    ? products.filter((product) => product.title.includes(query.trim()) || product.description.includes(query.trim()))
    : [];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/shop') return pathname === '/shop' && !selectedCategory;
    if (href.startsWith('/shop?category=')) return pathname === '/shop' && Boolean(selectedCategory);
    return pathname === href;
  };

  const utilityClass = isLight
    ? 'text-[#1C1917] hover:bg-stone-200/70'
    : 'text-[#FAF8F5] hover:bg-white/10';

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          backgroundColor: isLight ? 'rgba(250,248,245,0.95)' : 'rgba(0,0,0,0)',
          borderColor: isLight ? 'rgba(231,229,228,0.8)' : 'rgba(231,229,228,0)',
          boxShadow: isLight && scrolled && isHome ? '0 12px 30px -22px rgba(28,25,23,0.28)' : '0 0 0 rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md ${scrolled || !isHome ? 'py-2.5' : 'py-4'}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-5 lg:px-8">
          <Link href="/" aria-label="الجوهرة | Jawhara — الرئيسية" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/jawhara-mark.png"
              alt=""
              aria-hidden="true"
              width={306}
              height={654}
              className="max-h-9 w-auto object-contain"
            />
            <span className="flex flex-col leading-tight">
              <span className={`font-cairo text-base font-bold transition-colors duration-300 sm:text-lg ${isLight ? 'text-[#1C1917]' : 'text-[#FAF8F5]'}`}>الجوهرة</span>
              <span className={`text-[10px] tracking-[0.2em] transition-colors duration-300 ${isLight ? 'text-[#9A6B42]' : 'text-[#FAF8F5]/75'}`}>| Jawhara</span>
            </span>
          </Link>

          <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 md:flex lg:gap-9">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link key={link.label} href={link.href} aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-[15px] font-medium transition-colors lg:text-base ${active ? `font-bold ${isLight ? 'text-[#9A6B42]' : 'text-[#FAF8F5]'}` : isLight ? 'text-[#1C1917]/85 hover:text-[#9A6B42]' : 'text-[#FAF8F5]/90 hover:text-white'}`}>
                  {link.label}
                  {active && <motion.span layoutId="activeNavIndicator" className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full ${isLight ? 'bg-[#9A6B42]' : 'bg-[#FAF8F5]'}`} transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-1 sm:gap-2 md:flex">
            <button onClick={() => setSearchOpen(true)} aria-label="بحث" className={`rounded-full p-2.5 transition-colors ${utilityClass}`}><Search className="size-5" /></button>
            <Link href="/wishlist" aria-label="المفضلة" className={`relative rounded-full p-2.5 transition-colors ${utilityClass}`}><Heart className="size-5" />{wishlist.length > 0 && <span className="absolute -left-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9A6B42] px-1 text-[10px] font-bold text-white">{wishlist.length}</span>}</Link>
            <button onClick={openCart} aria-label="سلة التسوق" className={`relative rounded-full p-2.5 transition-colors ${utilityClass}`}><ShoppingBag className="size-5" />{cartCount > 0 && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -left-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9A6B42] px-1 text-[10px] font-bold text-white">{cartCount}</motion.span>}</button>
            <Link href="/account" aria-label="حسابي" className={`rounded-full p-2.5 transition-colors ${utilityClass}`}><User className="size-5" /></Link>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 md:hidden">
            <button onClick={() => setSearchOpen(true)} aria-label="بحث" className={`relative flex h-10 w-10 items-center justify-center rounded-full ${utilityClass}`}><Search className="size-5" /></button>
            <Link href="/account" aria-label="حسابي" className={`flex h-10 w-10 items-center justify-center rounded-full ${utilityClass}`}><User className="size-5" /></Link>
            <button onClick={openCart} aria-label="سلة التسوق" className={`relative flex h-10 w-10 items-center justify-center rounded-full ${utilityClass}`}><ShoppingBag className="size-5" />{cartCount > 0 && <span className="absolute -left-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9A6B42] px-1 text-[10px] font-bold text-white">{cartCount}</span>}</button>
          </div>
        </div>
      </motion.header>

      <nav aria-label="التنقل السفلي" className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200/80 bg-[#FAF8F5]/95 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-8px_24px_-20px_rgba(28,25,23,0.35)] backdrop-blur-md md:hidden">
        <ul className="mx-auto flex max-w-lg items-center justify-around px-1">
          {[
            { label: 'الرئيسية', href: '/', icon: Home },
            { label: 'المتجر', href: '/shop', icon: Store },
            { label: 'التصنيفات', href: '/shop?category=accessories', icon: Tags },
            { label: 'المفضلة', href: '/wishlist', icon: Heart },
            { label: 'طلباتي', href: '/orders', icon: ClipboardList },
          ].map((item) => {
            const active = isActive(item.href);
            const className = `relative flex min-h-12 w-full flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-medium transition-colors ${active ? 'font-bold text-[#9A6B42]' : 'text-[#57534E]'}`;
            return (
              <li key={item.label} className="flex-1">
                {item.label === 'التصنيفات' ? (
                  <button type="button" aria-haspopup="dialog" aria-expanded={categoriesOpen} onClick={() => setCategoriesOpen(true)} className={className}>
                    <item.icon className="size-5" strokeWidth={active ? 2.3 : 1.8} />
                    <span>{item.label}</span>
                  </button>
                ) : (
                  <Link href={item.href} aria-current={active ? 'page' : undefined} aria-label={item.href === '/wishlist' && wishlist.length > 0 ? `المفضلة، ${wishlist.length} عناصر` : undefined} className={className}>
                    <item.icon className="size-5" strokeWidth={active ? 2.3 : 1.8} />
                    {item.href === '/wishlist' && wishlist.length > 0 && <span aria-hidden="true" className="absolute right-1/2 top-0 flex h-4 min-w-4 translate-x-4 items-center justify-center rounded-full bg-[#9A6B42] px-1 text-[10px] font-bold text-white">{wishlist.length}</span>}
                    <span>{item.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <Drawer open={categoriesOpen} onOpenChange={setCategoriesOpen}>
        <DrawerContent dir="rtl" className="h-[80dvh] max-h-[80dvh] overflow-y-auto rounded-t-3xl border-border bg-background pb-[max(env(safe-area-inset-bottom),1rem)]">
          <DrawerHeader className="px-5 pb-2 pt-4 text-right">
            <DrawerTitle className="font-cairo text-xl font-bold text-charcoal">تصفحي حسب التصنيف</DrawerTitle>
            <DrawerDescription className="text-sm text-muted-foreground">اختاري القسم المناسب لتظهر منتجاته</DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-2 px-5 pb-4">
            {[
              { label: 'الكل', value: 'all' },
              { label: 'أزياء وطرح ومنتجات أطفال', value: 'apparel' },
              { label: 'مجوهرات وإكسسوارات', value: 'accessories' },
              { label: 'عناية وعطور', value: 'care' },
            ].map((category) => (
              <Link
                key={category.value}
                href={`/shop?category=${category.value}`}
                onClick={() => setCategoriesOpen(false)}
                className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 text-sm font-semibold text-charcoal transition-colors hover:border-champagne hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <span>{category.label}</span>
                <ArrowLeft className="size-4 text-champagne-dark" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </DrawerContent>
      </Drawer>

      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-start justify-center bg-[#1C1917]/55 px-4 pt-24 backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
            <motion.div initial={{ opacity: 0, y: -16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16, scale: 0.98 }} transition={{ duration: 0.15 }} className="w-full max-w-xl overflow-hidden rounded-2xl bg-card shadow-warm-lg" onClick={(event) => event.stopPropagation()}>
              <Command shouldFilter={false} className="font-tajawal">
                <div className="flex items-center gap-3 border-b border-border px-4"><Search className="size-4 text-muted-foreground" /><Command.Input ref={inputRef} value={query} onValueChange={setQuery} placeholder="ابحثي عن منتج، طرحة، عطر..." className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" /><button onClick={() => setSearchOpen(false)} className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary" aria-label="إغلاق"><X className="size-4" /></button></div>
                <Command.List className="max-h-80 overflow-y-auto p-2">{query.trim() ? results.length === 0 ? <div className="px-4 py-8 text-center text-sm text-muted-foreground">لا توجد نتائج مطابقة لبحثك</div> : null : <div className="px-4 py-8 text-center text-sm text-muted-foreground">ابدئي بكتابة اسم المنتج</div>}{results.map((product) => <Link key={product.id} href={`/products/${product.id}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary"><img src={product.images[0]} alt={product.title} className="size-12 rounded-lg object-cover" /><span className="flex-1"><span className="block text-sm font-medium text-charcoal">{product.title}</span><span className="block text-xs text-muted-foreground">{formatPrice(product.price)}</span></span></Link>)}</Command.List>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Navbar() {
  return <Suspense fallback={null}><NavbarContent /></Suspense>;
}
