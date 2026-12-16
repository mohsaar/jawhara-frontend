'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Command } from 'cmdk';
import { useStore } from '@/context/store-context';
import { formatPrice, products } from '@/lib/mock-data';

const navLinks = [
  { label: 'الرئيسية', href: '/' },
  { label: 'المتجر', href: '/shop' },
  { label: 'التصنيفات', href: '/shop' },
  { label: 'المفضلة', href: '/wishlist' },
  { label: 'طلباتي', href: '/orders' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const pathname = usePathname();
  const { cartCount, wishlist, openCart } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 60);
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results =
    query.trim().length > 0
      ? products.filter(
          (p) =>
            p.title.includes(query.trim()) ||
            p.description.includes(query.trim())
        )
      : [];

  const activeNavIndex =
    pathname === '/'
      ? 0
      : pathname === '/wishlist'
        ? 3
        : pathname === '/orders'
          ? 4
          : pathname === '/shop' || pathname.startsWith('/products/')
            ? 1
            : -1;

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-[rgb(var(--header-border)/0.32)] bg-[rgb(var(--header-surface)/0.94)] py-3 text-[rgb(var(--header-foreground))] shadow-warm backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full border font-cairo text-lg font-bold transition-colors duration-200 ${
                'border-champagne bg-champagne/15 text-ivory'
              }`}
            >
              ج
            </span>
            <span className="flex flex-col leading-tight">
              <span
                className="font-cairo text-xl font-bold text-ivory transition-colors duration-200"
              >
                الجوهرة
              </span>
              <span
                className="text-[11px] font-medium uppercase tracking-[0.3em] text-ivory/85 transition-colors duration-200"
              >
                Jawhara
              </span>
            </span>
          </Link>

          {/* Desktop links with layoutId indicator */}
          <nav className="hidden items-center gap-5 md:flex lg:gap-7">
            {navLinks.map((link, index) => {
              const active = index === activeNavIndex;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  prefetch
                  className={`relative py-1 text-base font-semibold transition-colors duration-150 ${
                    active
                      ? 'text-champagne-light'
                      : 'text-ivory hover:text-champagne-light'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-champagne"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="بحث"
              className="rounded-full p-2.5 text-ivory transition-colors hover:bg-white/10 hover:text-champagne-light"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/wishlist"
              prefetch
              aria-label="المفضلة"
              className="relative rounded-full p-2.5 text-ivory transition-colors hover:bg-white/10 hover:text-champagne-light"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -left-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              aria-label="سلة التسوق"
              className="relative rounded-full p-2.5 text-ivory transition-colors hover:bg-white/10 hover:text-champagne-light"
            >
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -left-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 text-[10px] font-bold text-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Link
              href="/login"
              prefetch
              aria-label="حسابي"
              className="hidden rounded-full p-2.5 text-ivory transition-colors hover:bg-white/10 hover:text-champagne-light sm:block"
            >
              <User className="h-5 w-5" />
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="القائمة"
              className="rounded-full p-2.5 text-ivory transition-colors hover:bg-white/10 hover:text-champagne-light md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[rgb(var(--header-border)/0.28)] bg-[rgb(var(--header-surface)/0.98)] md:hidden"
            >
              <ul className="flex flex-col gap-1 px-5 py-4">
                {navLinks.map((link, index) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      prefetch
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        index === activeNavIndex
                          ? 'bg-champagne/20 text-ivory'
                          : 'text-ivory hover:bg-white/10 hover:text-champagne-light'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/login"
                    prefetch
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-ivory hover:bg-white/10 hover:text-champagne-light"
                  >
                    <User className="h-4 w-4" /> تسجيل الدخول / حسابي
                  </Link>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Search modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-charcoal/50 px-4 pt-24 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl overflow-hidden rounded-2xl bg-card shadow-warm-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Command shouldFilter={false} className="font-tajawal">
                <div className="flex items-center gap-3 border-b border-border px-4">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Command.Input
                    ref={inputRef}
                    value={query}
                    onValueChange={setQuery}
                    placeholder="ابحثي عن عباية، فستان سهرة، قفطان..."
                    className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary"
                    aria-label="إغلاق"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <Command.List className="max-h-80 overflow-y-auto p-2">
                  <Command.Empty className="px-4 py-8 text-center text-sm text-muted-foreground">
                    {query.trim()
                      ? 'لا توجد نتائج مطابقة لبحثك'
                      : 'ابدئي بكتابة اسم المنتج'}
                  </Command.Empty>
                  {results.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.id}`}
                      prefetch
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary"
                    >
                      <Image
                        src={p.images[0]}
                        alt={p.title}
                        width={40}
                        height={48}
                        sizes="40px"
                        className="h-12 w-10 rounded-lg object-cover"
                      />
                      <span className="flex-1">
                        <span className="block text-sm font-medium text-charcoal">
                          {p.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {formatPrice(p.price)}
                        </span>
                      </span>
                    </Link>
                  ))}
                </Command.List>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
